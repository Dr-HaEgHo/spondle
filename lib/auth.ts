import config from '@/auth0.config';
import { 
  GoogleSignin,
  statusCodes,
  type User 
} from '@react-native-google-signin/google-signin';
import Auth0 from 'react-native-auth0';
import * as AppleAuthentication from 'expo-apple-authentication';

const auth0 = new Auth0({
  domain: config.domain,
  clientId: config.clientId,
});


GoogleSignin.configure({
  webClientId: '503198456089-02h32rc18rtd6g8hu086h86db0u6tgfg.apps.googleusercontent.com', 
  iosClientId: '503198456089-8qfs320kqg4m3he3b4an3q12kd6qnh9f.apps.googleusercontent.com', 
  offlineAccess: true, 
});

export const nativeGoogleLogin = async () => {
  try {
    // Native Google Sign-In
    await GoogleSignin.hasPlayServices();
    await GoogleSignin.signIn();
    const { idToken } = await GoogleSignin.getTokens();
    
    if (!idToken) throw new Error('No ID token received');

    // Auth0 Authentication
    const credentials = await auth0.webAuth.authorize({
      connection: 'google-oauth2',
      scope: 'openid profile email',
      parameters: {
        id_token: idToken, // Pass Google's ID token
        connection_scope: '',
        access_token: idToken,
      },
    });

    return credentials;
  } catch (error) {
    console.error('Google Sign-In Error:', error);
    throw error;
  }
};

export const nativeAppleLogin = async () => {
  try {
    // Native Sign-In
    const { identityToken } = await AppleAuthentication.signInAsync({
      requestedScopes: [
        AppleAuthentication.AppleAuthenticationScope.EMAIL,
        AppleAuthentication.AppleAuthenticationScope.FULL_NAME
      ]
    });

    if (!identityToken) throw new Error('No Apple ID token received');

    // Auth0 Authentication
    const credentials = await auth0.webAuth.authorize({
      connection: 'apple',
      scope: 'openid profile email',
      additionalParameters: {
        id_token: identityToken,
        access_token: identityToken // Some Auth0 setups need this
      }
    });

    return credentials;
  } catch (error: any) {
    if (error.code === 'ERR_CANCELED') return null;
    console.error('Apple Auth Error:', error);
    throw error;
  }
};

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