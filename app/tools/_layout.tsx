import { router, Tabs } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";
import { AntDesign, Entypo } from "@expo/vector-icons";
import { IconSymbol } from "@/components/ui/IconSymbol";

export default function ToolsLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
        headerShadowVisible: false,
        headerShown: false,
        headerTitle: "",
        tabBarStyle: {
          // display: "none",
        },
      }}
    >
      {/* <Tabs.Screen
        name="chores"
        options={{
          title: "Chores",
        }}
      />
      <Tabs.Screen
        name="finance"
        options={{
          title: "Finance",
        }}
      /> */}
    </Tabs>
  );
}
