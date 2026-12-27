import { TonecloneOAuth2Api } from '../TonecloneOAuth2Api.credentials';

test('uses a public PKCE client with fixed ToneClone endpoints', () => {
	const credential = new TonecloneOAuth2Api();
	expect(credential.dynamicClientRegistration).toBe(true);
	expect(credential.extends).toEqual(['oAuth2Api']);
	expect(
		credential.properties.filter((field) => field.type !== 'hidden').map((field) => field.name),
	).toEqual([]);
	expect(Object.fromEntries(credential.properties.map((p) => [p.name, p.default]))).toMatchObject({
		grantType: 'pkce',
		clientId: '',
		useDynamicClientRegistration: true,
		serverUrl: 'https://api.toneclone.ai/oauth/n8n',
		clientSecret: '',
		scope: 'openid offline_access',
		authUrl: 'https://dedttuquljamrzagcmwd.supabase.co/auth/v1/oauth/authorize',
		accessTokenUrl: 'https://dedttuquljamrzagcmwd.supabase.co/auth/v1/oauth/token',
		apiUrl: 'https://api.toneclone.ai',
	});
});
