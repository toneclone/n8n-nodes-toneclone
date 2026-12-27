import { TonecloneOAuth2Api } from '../TonecloneOAuth2Api.credentials';

test('uses a public PKCE client with fixed ToneClone endpoints', () => {
	const credential = new TonecloneOAuth2Api();
	expect(credential.extends).toEqual(['oAuth2Api']);
	expect(
		credential.properties.filter((field) => field.type !== 'hidden').map((field) => field.name),
	).toEqual(['clientId']);
	expect(Object.fromEntries(credential.properties.map((p) => [p.name, p.default]))).toMatchObject({
		grantType: 'pkce',
		clientSecret: '',
		scope: 'openid offline_access',
		authUrl: 'https://dedttuquljamrzagcmwd.supabase.co/auth/v1/oauth/authorize',
		accessTokenUrl: 'https://dedttuquljamrzagcmwd.supabase.co/auth/v1/oauth/token',
		apiUrl: 'https://api.toneclone.ai',
	});
});
