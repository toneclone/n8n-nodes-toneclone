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
