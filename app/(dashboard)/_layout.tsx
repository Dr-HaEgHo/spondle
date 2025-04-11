import { Tabs } from "expo-router";
import React from "react";
import { Image, Platform, TouchableOpacity } from "react-native";

import { HapticTab } from "@/components/HapticTab";
import { IconSymbol } from "@/components/ui/IconSymbol";
import TabBarBackground from "@/components/ui/TabBarBackground";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";

export default function DashboardLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
         screenOptions={{
           tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
           headerLeft: () => (
             <Image
               source={require("@/assets/images/logo-hifi.png")}
               style={{
                 width: 96,
                 height: 16,
                 marginLeft: 16,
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
           headerShadowVisible: false,
           headerShown: true,
           headerTitle: "",
   
          //  tabBarStyle: {
          //    display: "none",
          //  },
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
         <Tabs.Screen
           name="prompt"
           options={{
             title: "Prompt",
             tabBarIcon: ({ color }) => (
               <IconSymbol size={28} name="house.fill" color={color} />
             ),
           }}
         />
         <Tabs.Screen
           name="tools"
           options={{
             title: "Tools",
             tabBarIcon: ({ color }) => (
               <IconSymbol size={28} name="house.fill" color={color} />
             ),
           }}
         />
         <Tabs.Screen
           name="messages"
           options={{
             title: "Messages",
             tabBarIcon: ({ color }) => (
               <IconSymbol size={28} name="house.fill" color={color} />
             ),
           }}
         />
         <Tabs.Screen
           name="profile"
           options={{
             title: "Profile",
             tabBarIcon: ({ color }) => (
               <IconSymbol size={28} name="house.fill" color={color} />
             ),
           }}
         />
       </Tabs>
  );
}
