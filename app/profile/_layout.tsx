import { router, Tabs } from "expo-router";
import React from "react";
import { Image, TouchableOpacity, View } from "react-native";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";
import { AntDesign, Entypo } from "@expo/vector-icons";
import { IconSymbol } from "@/components/ui/IconSymbol";
import { ThemedText } from "@/components/ThemedText";
import { useGoBack } from "@/hooks/useGoBack";

export default function DashboardLayout() {
  const colorScheme = useColorScheme();
  const { goBack } = useGoBack();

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
              name="my-profile"
              options={{
                title: "Profile",
                tabBarIcon: ({ color }) => (
                  <IconSymbol size={28} name="house.fill" color={color} />
                ),
              }}
            /> 
      <Tabs.Screen
        name="about-you"
        options={{
          title: "About You",
          headerLeft: () => (
            <TouchableOpacity
              style={{
                marginLeft: 24,
                position: "relative",
              }}
              onPress={() => goBack(2)}
            >
              <Entypo name="chevron-left" size={24} color="#000" />
            </TouchableOpacity>
          ),
          headerTitle: () => (
            <View style={{ paddingLeft: 16 }}>
              <ThemedText style={{ fontSize: 14, color: "black", fontWeight: 600 }}>About You</ThemedText>
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="about-family"
        options={{
          title: "About your family",
          headerLeft: () => (
            <TouchableOpacity
              style={{
                marginLeft: 24,
                position: "relative",
              }}
              onPress={() => goBack(2)}
            >
              <Entypo name="chevron-left" size={24} color="#000" />
            </TouchableOpacity>
          ),
          headerShadowVisible: true,
          headerTitle: () => (
            <View style={{ paddingLeft: 16 }}>
              <ThemedText style={{ fontSize: 14, color: "black", fontWeight: 600 }}>
                About Your Household
              </ThemedText>
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="basic"
        options={{
          title: "Basic",
          headerLeft: () => (
            <TouchableOpacity
              style={{
                marginLeft: 24,
                position: "relative",
              }}
              onPress={() => goBack(2)}
            >
              <Entypo name="chevron-left" size={24} color="#000" />
            </TouchableOpacity>
          ),
          headerShadowVisible: true,
          headerTitle: () => (
            <View style={{ paddingLeft: 16 }}>
              <ThemedText style={{ fontSize: 14, color: "black", fontWeight: 600 }}>
                SpondleBasic
              </ThemedText>
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="premium"
        options={{
          title: "Premium",
          headerLeft: () => (
            <TouchableOpacity
              style={{
                marginLeft: 24,
                position: "relative",
              }}
              onPress={() => goBack(2)}
            >
              <Entypo name="chevron-left" size={24} color="#000" />
            </TouchableOpacity>
          ),
          headerShadowVisible: true,
          headerTitle: () => (
            <View style={{ paddingLeft: 16 }}>
              <ThemedText style={{ fontSize: 14, color: "black", fontWeight: 600 }}>
                SpondlePremium
              </ThemedText>
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="member-details"
        options={{
          title: "Member Details",
          headerLeft: () => (
            <TouchableOpacity
              style={{
                marginLeft: 24,
                position: "relative",
              }}
              onPress={() => goBack(2)}
            >
              <Entypo name="chevron-left" size={24} color="#000" />
            </TouchableOpacity>
          ),
          headerShadowVisible: true,
          headerTitle: () => (
            <View style={{ paddingLeft: 16 }}>
              <ThemedText style={{ fontSize: 14, color: "black", fontWeight: 600 }}>
                Member Details
              </ThemedText>
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="notification"
        options={{
          title: "Notification",
          headerLeft: () => (
            <TouchableOpacity
              style={{
                marginLeft: 24,
                position: "relative",
              }}
              onPress={() => goBack(2)}
            >
              <Entypo name="chevron-left" size={24} color="#000" />
            </TouchableOpacity>
          ),
          headerShadowVisible: true,
          headerTitle: () => (
            <View style={{ paddingLeft: 16 }}>
              <ThemedText style={{ fontSize: 14, color: "black", fontWeight: 600 }}>
                Notification Preference
              </ThemedText>
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="change-password"
        options={{
          title: "Change Password",
          headerLeft: () => (
            <TouchableOpacity
              style={{
                marginLeft: 24,
                position: "relative",
              }}
              onPress={() => goBack(2)}
            >
              <Entypo name="chevron-left" size={24} color="#000" />
            </TouchableOpacity>
          ),
          headerShadowVisible: true,
          headerTitle: () => (
            <View style={{ paddingLeft: 16 }}>
              <ThemedText style={{ fontSize: 14, color: "black", fontWeight: 600 }}>
                Change Password
              </ThemedText>
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="invite-family"
        options={{
          title: "Invite Family",
          headerLeft: () => (
            <TouchableOpacity
              style={{
                marginLeft: 24,
                position: "relative",
              }}
              onPress={() => goBack(2)}
            >
              <Entypo name="chevron-left" size={24} color="#000"/>
            </TouchableOpacity>
          ),
          headerShadowVisible: true,
          headerTitle: () => (
            <View style={{ paddingLeft: 16 }}>
              <ThemedText style={{ fontSize: 14, color: "black", fontWeight: 600 }}>
                Invite Family Member
              </ThemedText>
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="feedback"
        options={{
          title: "Feedback",
          headerLeft: () => null,
          headerTitle: () => null,
          headerTitleAlign: "left",
          headerRight: () => (
            <TouchableOpacity
              style={{
                marginRight: 16,
              }}
              onPress={() => goBack(2)}
            >
              <AntDesign
                name="close"
                size={30}
                color={Colors["light"].primary}
              />
            </TouchableOpacity>
          ),
        }}
      />
      
      <Tabs.Screen
        name="support"
        options={{
          title:"Support",
          headerShown: false,
          headerLeft: () => null,
          headerShadowVisible: true,
          headerTitle: () => null,
        }}
      />
    </Tabs>
  );
}
