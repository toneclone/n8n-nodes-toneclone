import type { IExecuteFunctions, ILoadOptionsFunctions } from 'n8n-workflow';
import { ToneClone } from '../ToneClone.node';

const node = new ToneClone();
function fixture(overrides = {}, count = 1) {
	const params: Record<string, unknown> = {
		resource: 'query',
		operation: 'generate',
		personaId: 'alex',
		prompt: 'Example',
		...overrides,
	};
	const request = jest.fn();
	const context = {
		getInputData: () => Array.from({ length: count }, () => ({ json: {} })),
		getNode: () => ({ name: 'ToneClone', type: 'n8n-nodes-toneclone.toneClone' }),
		getCredentials: async () => ({ apiUrl: 'https://api.toneclone.ai///' }),
		getNodeParameter: (name: string, _index: number, fallback: unknown) => params[name] ?? fallback,
		getCurrentNodeParameter: (name: string) => params[name],
		continueOnFail: () => false,
		helpers: { httpRequestWithAuthentication: request },
	};
	return {
		request,
		run: () => node.execute.call(context as unknown as IExecuteFunctions),
		load: context as unknown as ILoadOptionsFunctions,
	};
}

test.each(['{"content":"do not unwrap"}', '  [1,  2] ', '"quoted"', 'null', 'true'])(
	'preserves %s',
	async (content) => {
		const { request, run } = fixture();
		request.mockResolvedValue({ statusCode: 200, body: JSON.stringify({ content, done: true }) });
		const [[item]] = await run();
		expect(item.json).toMatchObject({ content, done: true, personaId: 'alex' });
		expect(request).toHaveBeenCalledWith(
			'tonecloneApi',
			expect.objectContaining({
				baseURL: 'https://api.toneclone.ai',
				url: '/query',
				ignoreHttpStatusErrors: true,
				body: { personaId: 'alex', prompt: 'Example', streaming: false },
			}),
		);
	},
);

test.each([
	[401, /API key/],
	[429, /allowance/],
	[402, /billing/],
	[503, /history/],
] as const)('does not replay %i', async (statusCode, pattern) => {
	const { request, run } = fixture();
	request.mockResolvedValue({ statusCode, body: { error: 'private' } });
	await expect(run()).rejects.toThrow(pattern);
	expect(request).toHaveBeenCalledTimes(1);
});

test('identifies second failed sample without including prompt or retrying', async () => {
	const { request, run } = fixture({}, 2);
	request
		.mockResolvedValueOnce({ statusCode: 200, body: { content: 'ok' } })
		.mockRejectedValueOnce(new Error('private'));
	await expect(run()).rejects.toThrow(/^Sample 2 .*history before retrying$/);
	expect(request).toHaveBeenCalledTimes(2);
});

test('missing persona stops before a draft request', async () => {
	const { request, run } = fixture({ personaId: ' ' });
	await expect(run()).rejects.toThrow(/Select a ToneClone persona/);
	expect(request).not.toHaveBeenCalled();
});

test('loads own and built-in personas and knowledge, submits the selected IDs', async () => {
	const { request, run, load } = fixture({ knowledgeCardIds: ['card'] });
	request
		.mockResolvedValueOnce([{ name: 'Alex', personaId: 'alex' }])
		.mockResolvedValueOnce([{ name: 'Example', personaId: 'demo' }])
		.mockResolvedValueOnce([{ name: 'Facts', knowledgeCardId: 'card' }])
		.mockResolvedValueOnce([{ personaId: 'demo' }])
		.mockResolvedValueOnce({ statusCode: 200, body: { content: 'ok' } });
	expect((await node.methods.loadOptions.getPersonas.call(load)).map((p) => p.value)).toEqual([
		'alex',
		'demo',
	]);
	expect((await node.methods.loadOptions.getKnowledgeCards.call(load))[0].value).toBe('card');
	await run();
	expect(request.mock.calls.map((c) => c[1].url)).toEqual([
		'/personas',
		'/personas/builtin',
		'/knowledge',
		'/personas/builtin',
		'/query',
	]);
	expect(request.mock.calls[4][1].body).toMatchObject({
		personaId: 'alex',
		knowledgeCardIds: ['card'],
	});
});

test('OAuth2 uses the same credential for dropdowns and preflight and never retries a rejected draft', async () => {
	const { request, run, load } = fixture({ authentication: 'oauth2' });
	request
		.mockResolvedValueOnce({})
		.mockResolvedValueOnce([])
		.mockResolvedValueOnce([])
		.mockResolvedValueOnce({})
		.mockResolvedValueOnce([])
		.mockResolvedValueOnce({})
		.mockResolvedValueOnce({ statusCode: 401, body: {} });
	await node.methods.loadOptions.getPersonas.call(load);
	await node.methods.loadOptions.getKnowledgeCards.call(load);
	await expect(run()).rejects.toThrow(/Reconnect/);
	expect(request.mock.calls.map(([, r]) => r.url)).toEqual([
		'/user',
		'/personas',
		'/personas/builtin',
		'/user',
		'/knowledge',
		'/user',
		'/query',
	]);
	for (const [auth, r] of request.mock.calls) {
		expect(auth).toBe('tonecloneOAuth2Api');
		expect(r).toMatchObject({ baseURL: 'https://api.toneclone.ai', disableFollowRedirect: true });
	}
	expect(request.mock.calls[6][1].ignoreHttpStatusErrors).toBe(true);
});

test.each([{ statusCode: 401 }, new Error('sensitive')])(
	'failed OAuth refresh stops before generation',
	async (error) => {
		const { request, run } = fixture({ authentication: 'oauth2' });
		request.mockRejectedValue(error);
		await expect(run()).rejects.toThrow(/Reconnect/);
		expect(request).toHaveBeenCalledTimes(1);
		expect(request.mock.calls[0][1].method).toBe('GET');
	},
);

test('OAuth2 training uploads and attaches the sample', async () => {
	const { request, run } = fixture({
		authentication: 'oauth2',
		resource: 'training',
		operation: 'uploadText',
		filename: 'voice',
		content: 'Example',
	});
	request
		.mockResolvedValueOnce({})
		.mockResolvedValueOnce({ fileId: 'sample' })
		.mockResolvedValueOnce({});
	await run();
	expect(request.mock.calls.map(([auth, r]) => [auth, r.url])).toEqual([
		['tonecloneOAuth2Api', '/user'],
		['tonecloneOAuth2Api', '/files/text'],
		['tonecloneOAuth2Api', '/personas/alex/files'],
	]);
});
