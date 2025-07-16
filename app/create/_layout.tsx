import { Tabs } from "expo-router";
import React from "react";
import { Image, Platform, TouchableOpacity } from "react-native";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";
import { ThemedView } from "@/components/ThemedView";
import { ThemedText } from "@/components/ThemedText";

export default function ChatLayout() {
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
      
      <Tabs.Screen
        name="chores-errands"
        options={{
          title: "Chores & Errands",
        }}
      />
      <Tabs.Screen
        name="chores-schedule"
        options={{
          title: "Chores Schedule",
        }}
      />
      <Tabs.Screen
        name="new-chore"
        options={{
          title: "New Chore",
        }}
      />
      <Tabs.Screen
        name="shopping-list"
        options={{
          title: "Shopping List",
        }}
      />
      <Tabs.Screen
        name="create-shopping-list"
        options={{
          title: "Create a Shopping List",
        }}
      />
    </Tabs>
  );
}
