import type { ICredentialType, INodeProperties } from 'n8n-workflow';

// n8n registers its exact callback on Connect.
// The client ID is public. A client secret must never ship with this node.
export class TonecloneOAuth2Api implements ICredentialType {
	name = 'tonecloneOAuth2Api';
	displayName = 'ToneClone OAuth2 API';
	extends = ['oAuth2Api'];
	dynamicClientRegistration = true;
	icon = {
		light: 'file:../nodes/Toneclone/toneclone.svg',
		dark: 'file:../nodes/Toneclone/toneclone.dark.svg',
	} as const;
	documentationUrl = 'https://github.com/toneclone/n8n-nodes-toneclone#oauth2';
	properties: INodeProperties[] = [
		{
			displayName: 'Use Dynamic Client Registration',
			name: 'useDynamicClientRegistration',
			type: 'hidden',
			default: true,
		},
		{
			displayName: 'Server URL',
			name: 'serverUrl',
			type: 'hidden',
			default: 'https://api.toneclone.ai/oauth/n8n',
		},
		{ displayName: 'Client ID', name: 'clientId', type: 'hidden', default: '', required: false },
		{ displayName: 'Grant Type', name: 'grantType', type: 'hidden', default: 'pkce' },
		{
			displayName: 'Client Secret',
			name: 'clientSecret',
			type: 'hidden',
			typeOptions: { password: true },
			default: '',
			required: false,
		},
		{
			displayName: 'Authorization URL',
			name: 'authUrl',
			type: 'hidden',
			default: 'https://dedttuquljamrzagcmwd.supabase.co/auth/v1/oauth/authorize',
		},
		{
			displayName: 'Access Token URL',
			name: 'accessTokenUrl',
			type: 'hidden',
			default: 'https://dedttuquljamrzagcmwd.supabase.co/auth/v1/oauth/token',
		},
		{ displayName: 'Authentication', name: 'authentication', type: 'hidden', default: 'body' },
		{ displayName: 'Scope', name: 'scope', type: 'hidden', default: 'openid offline_access' },
		{
			displayName: 'Auth URI Query Parameters',
			name: 'authQueryParameters',
			type: 'hidden',
			default: '',
		},
		{ displayName: 'API URL', name: 'apiUrl', type: 'hidden', default: 'https://api.toneclone.ai' },
	];
}
