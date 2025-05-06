import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { useFonts } from "expo-font";
import { router, Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect, useRef, useState } from "react";
import "react-native-reanimated";

import { useColorScheme } from "@/hooks/useColorScheme";
import GlobalContextProvider from "@/context/context";
import * as Notifications from "expo-notifications";
import * as SecureStore from "expo-secure-store";
import { registerForPushNotificationsAsync } from "@/hooks/useNotification"; // path to your function
import Toast from "react-native-toast-message";
import { useAuthStore } from "@/store/auth";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
    shouldShowBanner: false,
    shouldShowList: false,
  }),
});

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
  });
  // const [token, setToken] = useState<string | null>(null);

  const { setUserEmail } = useAuthStore();

  const [] = useState<string | null>(null);

  const notificationListener = useRef<any>(null);
  const responseListener = useRef<any>(null);

  // const getToken = async () => {
  //   const token = await SecureStore.getItemAsync("parentco-token");

  //   console.log("this is our secure token:::::", token);

  //   if (!loaded) {
  //     return;
  //   }

  //   if (token) {
  //     router.replace("/(dashboard)/home/home");
  //   } else {
  //     router.replace("/(auth)/signin/login");
  //   }
  // };
  // const getToken = async () => {
  //   const token = SecureStore.getItemAsync("parentco-token");
  // };

  useEffect(() => {
    registerForPushNotificationsAsync();

    // Listener for foreground notifications
    notificationListener.current =
      Notifications.addNotificationReceivedListener((notification) => {
        console.log("Notification received in foreground:", notification);
      });

    // Listener for response when user taps on a notification
    responseListener.current =
      Notifications.addNotificationResponseReceivedListener((response) => {
        console.log("User interacted with notification:", response);
      });

    return () => {
      Notifications.removeNotificationSubscription(
        notificationListener.current
      );
      Notifications.removeNotificationSubscription(responseListener.current);
    };
  }, []);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
      // getToken();
    }
  }, [loaded]);

  // useEffect(() => {
    
  // }, [token, loaded]);




  if (!loaded) {
    return null;
  }

  return (
    <GlobalContextProvider>
      <ThemeProvider
        value={colorScheme === "dark" ? DefaultTheme : DefaultTheme}
      >
        <Stack
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="+not-found" />
        </Stack>
        <Toast />
        <StatusBar style="auto" />
      </ThemeProvider>
    </GlobalContextProvider>
  );
}
