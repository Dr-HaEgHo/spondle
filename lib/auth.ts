// lib/auth.ts
import config from '@/auth0.config';
import * as AuthSession from 'expo-auth-session';
import * as WebBrowser from 'expo-web-browser';

WebBrowser.maybeCompleteAuthSession();

const auth0Domain = config.domain;
const clientId = config.clientId;

// Automatically generated URI for Expo Go with proxy
const redirectUri = AuthSession.makeRedirectUri({
  // useProxy: true,
}); 
// const redirectUri = 'exp://127.0.0.1:19000/--/'

export const loginWithAuth0 = async () => {

  console.log('Redirect URI::::::', redirectUri);

  const authRequest = new AuthSession.AuthRequest({
    clientId,
    redirectUri,
    responseType: AuthSession.ResponseType.Code,
    scopes: ['openid', 'profile', 'email'],
  });

  // Discovery config
  const discovery = {
    authorizationEndpoint: `https://${auth0Domain}/authorize`,
    tokenEndpoint: `https://${auth0Domain}/oauth/token`,
    revocationEndpoint: `https://${auth0Domain}/oauth/revoke`,
  };

  // Correct usage: instance method does NOT support useProxy
  const result = await authRequest.promptAsync(discovery);

  if (result.type === 'success') {
    console.log('Login successful!', result);
  } else {
    console.warn('Login cancelled or failed:', result);
  }
};































































// import config from '@/auth0.config';
// import { 
//   GoogleSignin,
//   statusCodes,
//   type User 
// } from '@react-native-google-signin/google-signin';
// import Auth0 from 'react-native-auth0';
// import * as AppleAuthentication from 'expo-apple-authentication';

// const auth0 = new Auth0({
//   domain: config.domain,
//   clientId: config.clientId,
// });

// GoogleSignin.configure({
//   webClientId: '503198456089-02h32rc18rtd6g8hu086h86db0u6tgfg.apps.googleusercontent.com', 
//   iosClientId: '503198456089-8qfs320kqg4m3he3b4an3q12kd6qnh9f.apps.googleusercontent.com', 
//   offlineAccess: true, 
// }); 

// export const nativeGoogleLogin = async () => {
//   try {
//     // Native Google Sign-In
//     await GoogleSignin.hasPlayServices();
//     await GoogleSignin.signIn();
//     const { idToken } = await GoogleSignin.getTokens();
    
//     if (!idToken) throw new Error('No ID token received');

//     // Auth0 Authentication
//     const credentials = await auth0.webAuth.authorize({
//       connection: 'google-oauth2',
//       scope: 'openid profile email',
//       parameters: {
//         id_token: idToken, // Pass Google's ID token
//         connection_scope: '',
//         access_token: idToken,
//       },
//     });

//     return credentials;
//   } catch (error) {
//     console.error('Google Sign-In Error:', error);
//     throw error;
//   }
// };

// export const nativeGoogleLogin = async () => {
//   try {
//     await GoogleSignin.hasPlayServices();
//     const userInfo = await GoogleSignin.signIn();
//     const { idToken } = await GoogleSignin.getTokens();

//     if (!idToken) throw new Error("No ID token received from Google");

//     const response = await fetch(`https://${config.domain}/oauth/token`, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         grant_type: "urn:ietf:params:oauth:grant-type:token-exchange",
//         subject_token: idToken,
//         subject_token_type: "urn:ietf:params:oauth:token-type:id_token",
//         // audience: config.audience, // Optional: your API identifier
//         scope: "openid profile email",
//         client_id: config.clientId,
//       }),
//     });

//     const data = await response.json();

//     if (!response.ok) throw new Error(data.error_description || "Auth0 token exchange failed");

//     return data; // { id_token, access_token, expires_in, token_type }
//   } catch (error) {
//     console.error("Google Sign-In Error:", error);
//     throw error;
//   }
// };


// export const nativeAppleLogin = async () => {
//   try {
//     // Native Sign-In
//     const { identityToken } = await AppleAuthentication.signInAsync({
//       requestedScopes: [
//         AppleAuthentication.AppleAuthenticationScope.EMAIL,
//         AppleAuthentication.AppleAuthenticationScope.FULL_NAME
//       ]
//     }); 

//     if (!identityToken) throw new Error('No Apple ID token received');

//     // Auth0 Authentication
//     const credentials = await auth0.webAuth.authorize({
//       connection: 'apple',
//       scope: 'openid profile email',
//       parameters: {
//         id_token: identityToken,
//         access_token: identityToken // Some Auth0 setups need this
//       }
//     });

//     return credentials;
//   } catch (error: any) {
//     if (error.code === 'ERR_CANCELED') return null;
//     console.error('Apple Auth Error:', error);
//     throw error;
//   }
// };

// export const nativeGoogleLogin = async () => {
//   try {
//     // 1. Check Play Services
//     await GoogleSignin.hasPlayServices();

//     // 2. Sign in and get user info
//     const userInfo: User = await GoogleSignin.signIn();

//     // 3. Get ID token (NEW METHOD)
//     const { idToken } = await GoogleSignin.getTokens();

//     // 4. Authenticate with Auth0
//     const credentials = await auth0.auth.loginWithNativeSocial({
//       connection: 'google-oauth2',
//       accessToken: idToken, // Use the retrieved token
//     });

//     return credentials;
//   } catch (error: any) {
//     if (error.code === statusCodes.SIGN_IN_CANCELLED) {
//       console.log('User cancelled login');
//     } else {
//       console.error('Google login error:', error);
//       throw error;
//     }
//   }
// };