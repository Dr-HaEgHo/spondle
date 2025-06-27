import { Tabs } from "expo-router";
import React from "react";
import { Image, Platform, TouchableOpacity } from "react-native";

import { HapticTab } from "@/components/HapticTab";
import { IconSymbol } from "@/components/ui/IconSymbol";
import TabBarBackground from "@/components/ui/TabBarBackground";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";

export default function HomeLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
        headerLeft: () => (
          <Image
            source={require("@/assets/images/logo-hifi.png")}
            style={{
              width: 90,
              height: 16,
              marginLeft: 16,
              // backgroundColor: "orange" ,
              resizeMode: "contain",
            }}
          />
        ),
        headerRight: () => (
          <TouchableOpacity
            style={{ 
                marginRight: 16,
              }}
          >
            <Image
              source={require("@/assets/images/bell.png")}
              style={{
                width: 24,
                height: 16,
                resizeMode: "contain",
                transform: "rotateZ(-45deg) ",
              }}
            />
          </TouchableOpacity>
        ),
        headerShown: false,
        headerTitle: "",

        tabBarStyle: {
          display: "none",
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="house.fill" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
