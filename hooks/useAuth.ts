import { useAuth0 } from 'react-native-auth0';
import * as WebBrowser from 'expo-web-browser';
import * as AuthSession from 'expo-auth-session';

WebBrowser.maybeCompleteAuthSession(); // Still required for Expo

export const useAuth = () => {
  
  const { authorize, clearSession, user, isLoading } = useAuth0();
  

  const loginWithGoogle = async () => {
    try {
      // const redirectUri = AuthSession.makeRedirectUri({
      //   path: 'callback', // Matches your Auth0 callback URL
      //   useProxy: true, // Required for Expo Go
      // });

      await authorize({
        scope: 'openid profile email',
        connection: 'google',
        redirectUrl: 'exp://127.0.0.1:19000/--/' // Dynamic redirect
      }, {
        customScheme: 'exp', // Force Expo handling
      });
    } catch (error) {
      console.error('Google login failed:', error);
    }
  };

  // const loginWithGoogle = async () => {
  //   console.log('Attempting Google login...');
  //   // Ensure you have the correct configuration for Google login
  //   try {
  //     await authorize({
  //       scope: 'openid profile email',
  //       connection: 'google',
  //       redirectUrl: 'exp://127.0.0.1:19000/--/', // Expo Go URL
  //     });

  //     user && console.log('USER::::::', user);
  //     console.log('Google login successful!');
  //   } catch (error) {
  //     console.error('Google login failed:', error);
  //   }
  // };

  const loginWithApple = async () => {
    try {
      await authorize({
        scope: 'openid profile email',
        connection: 'apple',
        redirectUrl: 'exp://127.0.0.1:19000/--/', // Expo Go URL
      });
    } catch (error) {
      console.error('Apple login failed:', error);
    }
  };

  return { loginWithGoogle, loginWithApple, logout: clearSession, user, isLoading };
};

