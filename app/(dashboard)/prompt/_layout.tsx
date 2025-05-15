import { Tabs } from "expo-router";
import React, { useEffect, useState } from "react";
import { Image, Platform, TouchableOpacity } from "react-native";

import { HapticTab } from "@/components/HapticTab";
import { IconSymbol } from "@/components/ui/IconSymbol";
import TabBarBackground from "@/components/ui/TabBarBackground";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";
import { getTopics } from "@/constants/promptService";
import { usePromptStore } from "@/store/prompts";
import Toast from "react-native-toast-message";

export default function PromptLayout() {
  const colorScheme = useColorScheme();

  
  const [loading, setLoading] = useState<boolean>(false);
  
  

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
        headerShown: false,
        headerTitle: "",
        tabBarStyle: {
          display: "none",
        },
      }}
    >
      <Tabs.Screen
        name="prompt"
        options={{
          title: "Prompt",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="house.fill" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
