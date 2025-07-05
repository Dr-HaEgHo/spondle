import { router, Tabs } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";
import { AntDesign, Entypo } from "@expo/vector-icons";
import { IconSymbol } from "@/components/ui/IconSymbol";

export default function CalendarLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
        headerShadowVisible: false,
        headerShown: true,
        headerTitle: "",
        tabBarStyle: {
          display: "none",
        },
      }}
    >
      <Tabs.Screen
        name="events"
        options={{
          title: "Events",
        }}
      />
      {/* <Tabs.Screen
        name="finance"
        options={{
          title: "Finance",
        }}
      /> */}
    </Tabs>
  );
}
