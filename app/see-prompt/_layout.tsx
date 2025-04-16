import { Tabs } from "expo-router";
import React, { useContext } from "react";
import { Image, Platform, TouchableOpacity } from "react-native";

import { HapticTab } from "@/components/HapticTab";
import { IconSymbol } from "@/components/ui/IconSymbol";
import TabBarBackground from "@/components/ui/TabBarBackground";
import { chatThemes, Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";
import { Entypo } from "@expo/vector-icons";

export default function PromptLayout() {
  const colorScheme = useColorScheme();
  

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
        // headerShown: false,
        // headerTitle: "",
        tabBarStyle: {
          display: "none",
        },
      }}
    >
      <Tabs.Screen
        name="see-all"
        options={{
          title: "See All",
          headerTitle: "See all",
          
          headerRight: () => null,
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="house.fill" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
