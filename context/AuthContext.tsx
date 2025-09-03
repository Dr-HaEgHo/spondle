// import { Auth0Provider } from 'auth0-react-native';
// import { Auth0Provider } from 'react-native-auth0';
import { Auth0Provider } from "react-native-auth0";
import * as AuthSession from "expo-auth-session";
import { useAuthRequest } from "expo-auth-session";
import config from "@/auth0.config";

export const AuthProvider = ({ children }: { children: any }) => {
  const redirectUri = AuthSession.makeRedirectUri({
    // useProxy: true, // Required for Expo Go
  });

  return (
    <Auth0Provider
      domain={config.domain}
      clientId={config.clientId}
      // redirectUri={redirectUri}
      // headers={{ "X-Custom-Header": "custom-value" }}
    >
      { children}
    </Auth0Provider>
  );
};
