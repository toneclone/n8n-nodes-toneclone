import {
	NodeConnectionType,
	NodeApiError,
	type IExecuteFunctions,
	type ILoadOptionsFunctions,
	NodeOperationError,
	type IHttpRequestOptions,
	type INodeExecutionData,
	type INodePropertyOptions,
	type INodeType,
	type INodeTypeDescription,
	type JsonObject,
} from 'n8n-workflow';
import { queryDescription } from './resources/query';
import { trainingDescription } from './resources/training';
import { getClientHeader } from '../../src/client-info';

function ensureJsonObject(data: unknown): JsonObject {
	if (typeof data === 'string') {
		try {
			return JSON.parse(data) as JsonObject;
		} catch {
			return { raw: data } as JsonObject;
		}
	}
	return (data ?? {}) as JsonObject;
}

function baseUrl(credentials: Record<string, unknown>): string {
	return String(
		credentials.apiUrl || credentials.api_url || credentials.url || 'https://api.toneclone.ai',
	)
		.trim()
		.replace(/\/+$/, '');
}

type Auth = 'tonecloneApi' | 'tonecloneOAuth2Api';

function credentialFor(value: unknown): Auth {
	return value === 'oauth2' ? 'tonecloneOAuth2Api' : 'tonecloneApi';
}

async function apiOrigin(context: ILoadOptionsFunctions | IExecuteFunctions, auth: Auth) {
	// Never forward an OAuth bearer to a custom API-key endpoint.
	if (auth === 'tonecloneOAuth2Api') return 'https://api.toneclone.ai';
	return baseUrl(await context.getCredentials(auth));
}

// A new OAuth account may open a dropdown before its first execution.
// /user bootstraps the account before plan-gated reads and refreshes stale tokens.
async function checkOAuth(context: ILoadOptionsFunctions | IExecuteFunctions, auth: Auth) {
	if (auth !== 'tonecloneOAuth2Api') return;
	const baseURL = await apiOrigin(context, auth);
	await context.helpers.httpRequestWithAuthentication.call(context, auth, {
		method: 'GET',
		baseURL,
		url: '/user',
		disableFollowRedirect: true,
		headers: { 'X-Client': getClientHeader(baseURL) },
		json: true,
	});
}

async function list(context: ILoadOptionsFunctions | IExecuteFunctions, url: string, auth: Auth) {
	const baseURL = await apiOrigin(context, auth);
	const data = await context.helpers.httpRequestWithAuthentication.call(context, auth, {
		method: 'GET',
		disableFollowRedirect: true,
		url,
		baseURL,
		headers: { 'X-Client': getClientHeader(baseURL) },
		json: true,
	});
	if (!Array.isArray(data))
		throw new NodeOperationError(context.getNode(), 'Expected a list from ToneClone');
	return data;
}

function extractFileId(payload: JsonObject): string | undefined {
	const maybeDirect = payload.fileId;
	if (typeof maybeDirect === 'string') {
		return maybeDirect;
	}
	const maybeUpper = (payload as { FileID?: unknown }).FileID;
	if (typeof maybeUpper === 'string') {
		return maybeUpper;
	}
	const nested = payload.file as JsonObject | undefined;
	if (nested && typeof nested === 'object') {
		const nestedId = (nested as { fileId?: unknown }).fileId;
		if (typeof nestedId === 'string') {
			return nestedId;
		}
	}
	return undefined;
}

export class ToneClone implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'ToneClone',
		name: 'toneClone',
		icon: { light: 'file:toneclone.svg', dark: 'file:toneclone.dark.svg' },
		usableAsTool: true,
		group: ['output'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Draft emails and posts in your own writing voice',
		defaults: {
			name: 'ToneClone',
		},
		inputs: [NodeConnectionType.Main],
		outputs: [NodeConnectionType.Main],
		credentials: [
			{
				name: 'tonecloneApi',
				required: true,
				displayOptions: { show: { authentication: ['apiKey'] } },
			},
			{
				name: 'tonecloneOAuth2Api',
				required: true,
				displayOptions: { show: { authentication: ['oauth2'] } },
			},
		],
		requestDefaults: {
			baseURL: '={{$credentials.apiUrl}}',
		},
		properties: [
			{
				displayName: 'Authentication',
				name: 'authentication',
				type: 'options',
				noDataExpression: true,
				options: [
					{ name: 'API Key', value: 'apiKey' },
					{ name: 'OAuth2', value: 'oauth2' },
				],
				// Existing workflows have no authentication parameter.
				default: 'apiKey',
			},
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Write with Your Persona',
						value: 'query',
						description: 'Write with your ToneClone persona',
					},
					{
						name: 'Training',
						value: 'training',
						description: 'Submit content to train your personas',
					},
				],
				default: 'query',
			},
			...queryDescription,
			...trainingDescription,
		],
	};

	methods = {
		loadOptions: {
			async getPersonas(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]> {
				const auth = credentialFor(this.getCurrentNodeParameter('authentication'));
				await checkOAuth(this, auth);
				const own = await list(this, '/personas', auth);
				const builtIn =
					this.getCurrentNodeParameter('resource') === 'training'
						? []
						: await list(this, '/personas/builtin', auth);
				return [
					...own.map((p) => ({
						name: p.name,
						value: p.personaId,
						description: `Status: ${p.trainingStatus || 'unknown'}`,
					})),
					...builtIn.map((p) => ({
						name: p.name,
						value: p.personaId,
						description: 'Built-in persona',
					})),
				];
			},
			async getKnowledgeCards(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]> {
				const auth = credentialFor(this.getCurrentNodeParameter('authentication'));
				await checkOAuth(this, auth);
				const cards = await list(this, '/knowledge', auth);
				return cards.map((card) => ({
					name: card.name,
					value: card.knowledgeCardId,
					description: card.description || '',
				}));
			},
		},
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];

		for (let i = 0; i < items.length; i++) {
			const resource = this.getNodeParameter('resource', i) as string;
			const operation = this.getNodeParameter('operation', i) as string;

			const auth = credentialFor(this.getNodeParameter('authentication', i, 'apiKey'));
			let checkingConnection = false;
			try {
				const personaId = String(this.getNodeParameter('personaId', i, '') || '').trim();
				if (!personaId)
					throw new NodeOperationError(this.getNode(), 'Select a ToneClone persona before running');
				const baseURL = await apiOrigin(this, auth);
				const client = getClientHeader(baseURL);
				if (auth === 'tonecloneOAuth2Api') {
					// n8n refreshes on a thrown 401. Do this on a safe read before a
					// billable draft, which deliberately does not throw or replay on 401.
					checkingConnection = true;
					await checkOAuth(this, auth);
					checkingConnection = false;
				}
				if (resource === 'query' && operation === 'generate') {
					const prompt = this.getNodeParameter('prompt', i) as string;
					const knowledgeCardIdsRaw = this.getNodeParameter('knowledgeCardIds', i, []) as
						| string[]
						| string;
					const knowledgeCardIds = Array.isArray(knowledgeCardIdsRaw)
						? knowledgeCardIdsRaw
						: knowledgeCardIdsRaw
							? [knowledgeCardIdsRaw]
							: [];
					const additionalOptions = this.getNodeParameter('additionalOptions', i, {}) as {
						context?: string;
						formality?: number;
						readingLevel?: number;
						length?: number;
					};

					const isBuiltInPersona =
						knowledgeCardIds.length > 0 &&
						(await list(this, '/personas/builtin', auth)).some((p) => p.personaId === personaId);

					const requestBody: Record<string, unknown> = {
						personaId,
						prompt,
						streaming: false,
					};

					if (!isBuiltInPersona && Array.isArray(knowledgeCardIds) && knowledgeCardIds.length > 0) {
						requestBody.knowledgeCardIds = knowledgeCardIds;
					}

					if (additionalOptions.context) {
						requestBody.context = additionalOptions.context;
					}

					if (additionalOptions.formality !== undefined) {
						requestBody.formality = additionalOptions.formality;
					}

					if (additionalOptions.readingLevel !== undefined) {
						requestBody.readingLevel = additionalOptions.readingLevel;
					}

					if (additionalOptions.length !== undefined) {
						requestBody.length = additionalOptions.length;
					}

					const response = await this.helpers.httpRequestWithAuthentication.call(this, auth, {
						method: 'POST',
						url: '/query',
						// Handle 401 here so n8n's auth helper cannot replay this billable POST.
						ignoreHttpStatusErrors: true,
						returnFullResponse: true,
						disableFollowRedirect: true,
						json: true,
						baseURL,
						headers: {
							'Content-Type': 'application/json',
							'X-Client': client,
						},
						body: requestBody,
					});

					if (response.statusCode < 200 || response.statusCode >= 300) {
						throw new NodeApiError(
							this.getNode(),
							{ statusCode: response.statusCode },
							{
								httpCode: String(response.statusCode),
								itemIndex: i,
							},
						);
					}
					const normalizedResponse = ensureJsonObject(response.body);
					const candidate = normalizedResponse.content ?? normalizedResponse.result;
					const contentText =
						typeof candidate === 'object' && candidate
							? (candidate as JsonObject).content
							: candidate;
					if (typeof contentText !== 'string' || !contentText.trim()) {
						throw new NodeOperationError(
							this.getNode(),
							'No draft returned. Check ToneClone history before retrying',
						);
					}
					const doneFlag = normalizedResponse.done;

					const itemJson: JsonObject = {
						content: contentText,
						personaId,
						prompt,
						knowledgeCardIds: !isBuiltInPersona ? knowledgeCardIds : [],
						isBuiltInPersona,
						...additionalOptions,
					};
					if (typeof doneFlag === 'boolean') {
						itemJson.done = doneFlag;
					}

					returnData.push({
						json: itemJson,
						pairedItem: { item: i },
					});
				} else if (resource === 'training' && operation === 'uploadText') {
					const content = this.getNodeParameter('content', i) as string;
					const filename = this.getNodeParameter('filename', i) as string;

					const requestBody = {
						content,
						filename: filename.endsWith('.txt') ? filename : `${filename}.txt`,
						source: 'n8n',
					};

					const uploadResponse = await this.helpers.httpRequestWithAuthentication.call(this, auth, {
						method: 'POST',
						disableFollowRedirect: true,
						url: '/files/text',
						baseURL,
						headers: {
							'Content-Type': 'application/json',
							'X-Client': client,
						},
						body: requestBody,
						json: true,
					});

					const uploadJson = ensureJsonObject(uploadResponse);
					const fileId = extractFileId(uploadJson);
					if (!fileId) {
						const detail =
							(uploadJson.error as string) ??
							(uploadJson.message as string) ??
							(uploadJson.raw as string);
						throw new NodeApiError(this.getNode(), {
							message: 'ToneClone API did not return a fileId for uploaded text.',
							description: detail,
						} as JsonObject);
					}

					await this.helpers.httpRequestWithAuthentication.call(this, auth, {
						method: 'POST',
						disableFollowRedirect: true,
						url: `/personas/${encodeURIComponent(personaId)}/files`,
						baseURL,
						headers: {
							'Content-Type': 'application/json',
							'X-Client': client,
						},
						body: {
							fileIds: [fileId],
						},
						json: true,
					});

					const cleanResponse = { ...uploadJson };
					delete cleanResponse.PK;
					delete cleanResponse.SK;
					delete cleanResponse.userId;
					delete cleanResponse.s3Key;

					returnData.push({
						json: {
							...cleanResponse,
							personaId,
							operation: 'uploadText',
							associated: true,
						},
						pairedItem: { item: i },
					});
				} else if (resource === 'training' && operation === 'uploadFile') {
					const binaryPropertyName = this.getNodeParameter('binaryProperty', i) as string;

					const binaryData = items[i].binary?.[binaryPropertyName];
					if (!binaryData) {
						throw new NodeApiError(this.getNode(), {
							message: `No binary data found in property "${binaryPropertyName}"`,
						} as JsonObject);
					}

					const buffer = await this.helpers.getBinaryDataBuffer(i, binaryPropertyName);

					const form = new FormData();
					form.append(
						'file',
						new Blob([new Uint8Array(buffer)], {
							type: binaryData.mimeType || 'application/octet-stream',
						}),
						binaryData.fileName || 'upload',
					);
					form.append('source', 'n8n');
					const uploadResponse = await this.helpers.httpRequestWithAuthentication.call(this, auth, {
						method: 'POST',
						disableFollowRedirect: true,
						url: '/files',
						baseURL,
						headers: { 'X-Client': client },
						// n8n's axios adapter supports native FormData, older peer types only declare form-data.
						body: form as unknown as IHttpRequestOptions['body'],
						json: true,
					});

					const uploadJson = ensureJsonObject(uploadResponse);
					const fileId = extractFileId(uploadJson);
					if (!fileId) {
						const detail =
							(uploadJson.error as string) ??
							(uploadJson.message as string) ??
							(uploadJson.raw as string);
						throw new NodeApiError(this.getNode(), {
							message: 'ToneClone API did not return a fileId for uploaded binary data.',
							description: detail,
						} as JsonObject);
					}

					await this.helpers.httpRequestWithAuthentication.call(this, auth, {
						method: 'POST',
						disableFollowRedirect: true,
						url: `/personas/${encodeURIComponent(personaId)}/files`,
						baseURL,
						headers: {
							'Content-Type': 'application/json',
							'X-Client': client,
						},
						body: {
							fileIds: [fileId],
						},
						json: true,
					});

					const cleanResponse = { ...uploadJson };
					delete cleanResponse.PK;
					delete cleanResponse.SK;
					delete cleanResponse.userId;
					delete cleanResponse.s3Key;

					returnData.push({
						json: {
							...cleanResponse,
							personaId,
							operation: 'uploadFile',
							associated: true,
						},
						pairedItem: { item: i },
					});
				} else {
					throw new NodeApiError(this.getNode(), {
						message: `Unsupported operation: ${resource}.${operation}`,
					} as JsonObject);
				}
			} catch (error) {
				const status = Number(error?.httpCode ?? error?.statusCode ?? error?.response?.status);
				const guidance: Record<number, string> = {
					401:
						auth === 'tonecloneOAuth2Api'
							? 'Reconnect the ToneClone OAuth2 credential'
							: 'Check the ToneClone API key',
					403: 'Check access to this persona and your plan',
					404: 'Check the selected persona and API URL',
					402: 'Check ToneClone billing and draft allowance',
					429: 'Check your draft allowance or rate limit before retrying',
				};
				const detail =
					guidance[status] ||
					(checkingConnection &&
						'OAuth2 connection check failed. Reconnect the ToneClone credential if the problem persists. No draft or upload request was sent') ||
					(error instanceof NodeOperationError
						? error.message
						: 'ToneClone request failed. Check your history before retrying');
				const message = `Sample ${i + 1} (${operation}): ${detail}`;
				if (this.continueOnFail()) {
					returnData.push({
						json: {
							error: message,
						},
						pairedItem: { item: i },
					});
					continue;
				}
				throw new NodeOperationError(this.getNode(), message, { itemIndex: i });
			}
		}

		return [returnData];
	}
}
