import { Tabs } from "expo-router";
import React from "react";
import { Image, Platform } from "react-native";

import { HapticTab } from "@/components/HapticTab";
import { IconSymbol } from "@/components/ui/IconSymbol";
import TabBarBackground from "@/components/ui/TabBarBackground";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";

export default function SigninLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
        headerLeft: () => null,
        // headerLeft: () => (
        //   <Image
        //     source={require("@/assets/images/logo-hifi.png")}
        //     style={{ width: 96, height: 16, resizeMode: "contain" }}
        //   />
        // ),
        headerShown: false,
        
        tabBarStyle: {
          display: "none"
        },
      }}
    >
      <Tabs.Screen
        name="login"
        options={{
          title: "Sign In",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="house.fill" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
