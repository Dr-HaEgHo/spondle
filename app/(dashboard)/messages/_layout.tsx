import { Tabs } from "expo-router";
import React from "react";
import { Image, Platform, TouchableOpacity, View } from "react-native";
import { IconSymbol } from "@/components/ui/IconSymbol";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";

export default function PromptLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
        headerLeft: () => (
          <View>

          </View>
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
        name="messages-home"
        options={{
          title: "Chat Messages",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="house.fill" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
