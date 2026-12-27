import type { ICredentialType, INodeProperties } from 'n8n-workflow';

// Public clients use one exact, pre-registered callback per installation.
// The client ID is public. A client secret must never ship with this node.
export class TonecloneOAuth2Api implements ICredentialType {
	name = 'tonecloneOAuth2Api';
	displayName = 'ToneClone OAuth2 API';
	extends = ['oAuth2Api'];
	icon = {
		light: 'file:../nodes/Toneclone/toneclone.svg',
		dark: 'file:../nodes/Toneclone/toneclone.dark.svg',
	} as const;
	documentationUrl = 'https://github.com/toneclone/n8n-nodes-toneclone#oauth2';
	properties: INodeProperties[] = [
		{
			displayName: 'Client ID',
			name: 'clientId',
			type: 'string',
			default: '',
			required: true,
			description:
				'Public client ID issued by ToneClone for the exact OAuth Redirect URL shown above',
		},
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
