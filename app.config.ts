import "dotenv/config";
import { ExpoConfig } from "@expo/config-types";

const config: ExpoConfig = {
  name: "spondle",
  slug: "spondle",
  icon: "./assets/images/adaptive-icon.png",
  scheme: "spondle",
  platforms: ["ios", "android", "web"],
  version: "1.0.0",
  splash: {
    image: "./assets/images/splash.png",
    resizeMode: "cover",
    backgroundColor: "#000000",
  },
  extra: {
    BASE_URL: process.env.BASE_URL,
    DOMAIN: process.env.EAS_APP_DOMAIN,
    CLIENT_ID: process.env.EAS_APP_CLIENT_ID,
    eas: {
      projectId: "242b0eaa-189d-4ad5-aca4-62105fee7c2d",
    },
  },
  android: {
    package: "com.parentco.spondle",
    googleServicesFile: "./google-services.json",
    intentFilters: [
      {
        action: "VIEW",
        autoVerify: true,
        data: [
          {
            scheme: "https",
            host: "*.webapp.io",
            pathPrefix: "/records",
          },
        ],
        category: ["BROWSABLE", "DEFAULT"],
      },
    ],
  },
  runtimeVersion: {
    policy: "appVersion",
  },
  ios: {
    bundleIdentifier: "com.parentco.spondle",
    usesAppleSignIn: true,
    googleServicesFile: "./GoogleService-Info.plist",
    associatedDomains: ["applinks:expo.dev", "applinks:expo.dev"],
    infoPlist: {
      ITSAppUsesNonExemptEncryption: false,
    },
  },
  plugins: [
    "@react-native-google-signin/google-signin",
    "expo-apple-authentication",
    "expo-notifications",
    // 'expo-splash-screen',
    "expo-secure-store",
    [
      "expo-splash-screen",
      {
        backgroundColor: "#000000",
        image: "./assets/images/splash.png",
        resizeMode: "cover",
        dark: {
          image: "./assets/images/splash.png",
          backgroundColor: "#000000",
        },
        imageWidth: 1024,
      },
    ],
  ],
};

export default config;
