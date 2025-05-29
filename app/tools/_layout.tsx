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
          display: "none",
        },
      }}
    >
      {/* <Tabs.Screen
        name="chores"
        options={{
          title: "Chores",
          headerLeft: () => (
            <TouchableOpacity
              style={{
                marginLeft: 24,
                position: "relative",
              }}
              onPress={() => router.back()}
            >
              <Entypo name="chevron-left" size={24} color="#000" />
            </TouchableOpacity>
          ),
          headerShadowVisible: true,
          // headerTitle: () => (
          //   <View style={{ paddingLeft: 16 }}>
          //     <Text style={{ fontSize: 18, fontWeight: 600 }}>
          //       Change Password
          //     </Text>
          //   </View>
          // ),
        }}
      /> */}
    </Tabs>
  );
}
