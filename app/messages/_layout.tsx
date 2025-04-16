import { Tabs } from "expo-router";
import React, { useContext } from "react";
import { Image, Platform, TouchableOpacity, View } from "react-native";

import { HapticTab } from "@/components/HapticTab";
import { IconSymbol } from "@/components/ui/IconSymbol";
import TabBarBackground from "@/components/ui/TabBarBackground";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";
import { ThemedView } from "@/components/ThemedView";
import { ThemedText } from "@/components/ThemedText";
import { GlobalContext } from "@/context/context";

export default function MessagesLayout() {
  const colorScheme = useColorScheme();

  const { seeHeader } = useContext(GlobalContext);

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
        //  headerLeft: () => (
        //    <Image
        //      source={require("@/assets/images/logo-hifi.png")}
        //      style={{
        //        width: 96,
        //        height: 16,
        //        marginLeft: 16,
        //        resizeMode: "contain",
        //      }}
        //    />
        //  ),
        //  headerRight: () => (
        //    <TouchableOpacity
        //      style={{
        //          marginRight: 16,
        //          position: "relative",
        //        }}
        //    >
        //      <Image
        //        source={require("@/assets/images/bell.png")}
        //        style={{
        //          width: 24,
        //          height: 24,
        //          resizeMode: "contain",
        //          transform: "rotateZ(-45deg) ",
        //        }}
        //      />
        //      <ThemedView style={{
        //       width: 14,
        //       height: 14,
        //       borderRadius: 999,
        //       backgroundColor: Colors["light"].notification,
        //       alignItems: "center",
        //       justifyContent: "center",
        //       top:-8,
        //       right: -2,
        //       position: "absolute"
        //      }}>
        //       <ThemedText style={{
        //         fontSize: 8,
        //         color: "white",
        //         fontWeight: 700,
        //         lineHeight: 8
        //       }}>1</ThemedText>
        //      </ThemedView>
        //    </TouchableOpacity>
        //  ),
        headerShadowVisible: false,
        headerShown: true,
        headerTitle: "",

        tabBarStyle: {
          display: "none",
        },
      }}
    >
      <Tabs.Screen
        name="message"
        options={{
          title: "Message",
          headerLeft: () => (
            <View style={{ marginLeft: 16 }}>
              <ThemedText
                style={{
                  fontSize: 22,
                  fontWeight: 600,
                  color: Colors["light"].primary,
                }}
              >
                Messages
              </ThemedText>
            </View>
          ),
          tabBarIcon: ({ focused }) => (
            <Image
              source={
                focused
                  ? require("@/assets/icons/Messages-hi.png")
                  : require("@/assets/icons/Messages-lo.png")
              }
              style={{
                width: 24,
                height: 24,
                tintColor: focused
                  ? Colors["light"].primary
                  : Colors["light"].grayUnfocused, // optional
              }}
              resizeMode="contain"
            />
          ),
          tabBarActiveTintColor: Colors["light"].primary,
          tabBarInactiveTintColor: Colors["light"].grayUnfocused,
        }}
      />
    </Tabs>
  );
}
