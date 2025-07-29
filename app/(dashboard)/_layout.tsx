import { router, Tabs } from "expo-router";
import { useContext, useEffect } from "react";
import { Image, Platform, TouchableOpacity, View } from "react-native";

import { HapticTab } from "@/components/HapticTab";
import { IconSymbol } from "@/components/ui/IconSymbol";
import TabBarBackground from "@/components/ui/TabBarBackground";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";
import { ThemedView } from "@/components/ThemedView";
import { ThemedText } from "@/components/ThemedText";
import { GlobalContext } from "@/context/context";
import { getUserProfile } from "@/constants/authService";
import Toast from "react-native-toast-message";
import { useAuthStore } from "@/store/auth";
import { getTopics } from "@/constants/promptService";
import { usePromptStore } from "@/store/prompts";
import { getChatrooms, getMessages } from "@/constants/messageService";
import { useMessagesStore } from "@/store/messages";
import ably from "@/lib/ably";
import { getFamily } from "@/constants/profileService";
import Premium from "@/components/ui/Premium";

export default function DashboardLayout() {
  const colorScheme = useColorScheme();

  const { seeHeader, setLoadingProfile, messages } = useContext(GlobalContext);
  const { setUserProfile } = useAuthStore();
  const { setTopics, topics, setPromptId } = usePromptStore();
  const { rooms, setRooms } = useMessagesStore();
  const { userProfile, setIsReady } = useAuthStore();
  const { setFamilyMembers } = useMessagesStore();

  const fetchTopics = async () => {
    try {
      const res = await getTopics();
      if (res) {
        // Do the needful thing to the prompts
        setTopics(res.topics);
        topics.forEach((topic: any) => {});
      }
    } catch (err: any) {
      // Toast.show({
      //   type: "error",
      //   text1: "Error Fetching Topics",
      // });
    }
  };

  const fetchChatRooms = async () => {
    let newArr: any = [];
    try {
      const response = await getChatrooms();
      console.log("ROOMS SUCCESS::::::", response.rooms);

      if (response && response.rooms) {
        newArr = response.rooms
          .map((item: any) => ({ ...item, tag: "Messages" }))
          .sort(
            (a: any, b: any) =>
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          ); // 👈 Sort descending
      }
      setRooms(newArr);
    } catch (err) {
      console.log("ROOMS ERROR::::::", err);
    }
  };

  const fetchMessages = async () => {
    try {
      const response = await getMessages("");

      console.log("MESAGES SUCCESS::::::", response);
    } catch (err) {
      console.log("MESAGES ERROR::::::", err);
    }
  };

  const getUserData = async () => {
    // if(userProfile !== null) return;

    // setLoadingProfile(true);
    try {
      const res = await getUserProfile();

      if (res) {
        console.log("USER PROFILE SUCCESS:::::::", res);
        setUserProfile(res.user);
      }
      // Toast.show({
      //   type: "success",
      //   text1: "Authenticated!",
      // });
      // setLoadingProfile(false);
      setIsReady(true);
      fetchTopics();
    } catch (err) {
      console.log("USER PROFILE ERROR::::: ", err);
      // setLoadingProfile(false);
    }
  };

  const fetchFamilyMembers = async () => {
    // setLoading(true);
    try {
      const res = await getFamily();
      console.log("FAMILY MEMBERS SUCCESS::::::", res.users);
      if (res) setFamilyMembers(res.users);
      // setLoading(false);
    } catch (err: any) {
      console.log("FAMILY MEMBERS ERROR::::::", err);
      // setLoading(false);
    }
  };

  useEffect(() => {
    // handleRealTime();
  }, []);

  useEffect(() => {
    getUserData();
    fetchChatRooms();
    fetchFamilyMembers();
  }, []);

  return (
    <> 
    {/* <Premium /> */}
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
          headerLeft: () => (
            <Image
              source={require("@/assets/images/logo-hifi.png")}
              style={{
                width: 90,
                height: 22,
                marginLeft: 14,
                // backgroundColor: "red",
                resizeMode: "contain",
              }}
            />
          ),
          headerRight: () => (
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 8,
              }}
            >
              <TouchableOpacity
                style={{
                  marginRight: 16,
                  position: "relative",
                  alignItems: "center",
                  // backgroundColor: "green"
                }}
                onPress={() => router.push("calendar/events")}
              >
                <Image
                  source={require("@/assets/icons/solid-cal.png")}
                  style={{
                    width: 24,
                    height: 24,
                    resizeMode: "contain",
                    // transform: "rotateZ(-45deg) ",
                  }}
                />
                {/* <ThemedView
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: 999,
                  backgroundColor: Colors["light"].notification,
                  alignItems: "center",
                  justifyContent: "center",
                  top: -8,
                  right: -2,
                  position: "absolute",
                }}
              >
                <ThemedText
                  style={{
                    fontSize: 8,
                    color: "white",
                    fontWeight: 700,
                    lineHeight: 8,
                  }}
                >
                  1
                </ThemedText>
              </ThemedView> */}
              </TouchableOpacity>

              <TouchableOpacity
                style={{
                  marginRight: 16,
                  position: "relative",
                  // backgroundColor: "green"
                }}
                onPress={() => router.push("/notifications/note")}
              >
                <Image
                  source={require("@/assets/images/bell.png")}
                  style={{
                    width: 24,
                    height: 20,
                    resizeMode: "cover",
                    transform: "rotateZ(-45deg) ",
                  }}
                />
                <ThemedView
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: 999,
                    backgroundColor: Colors["light"].notification,
                    alignItems: "center",
                    justifyContent: "center",
                    top: -8,
                    right: -2,
                    position: "absolute",
                  }}
                >
                  <ThemedText
                    style={{
                      fontSize: 8,
                      color: "white",
                      fontWeight: 700,
                      lineHeight: 8,
                    }}
                  >
                    1
                  </ThemedText>
                </ThemedView>
              </TouchableOpacity>
            </View>
          ),
          headerShadowVisible: false,
          headerShown: true,
          headerTitle: "",

          //  tabBarStyle: {
          //    display: "none",
          //  },
        }}
      >
       <ThemedText>Hello</ThemedText>
        <Tabs.Screen
          name="home"
          options={{
            title: "Home",
            tabBarIcon: ({ focused }) => (
              <Image
                source={
                  focused
                    ? require("@/assets/icons/Home-hi.png")
                    : require("@/assets/icons/Home-lo.png")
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
        <Tabs.Screen
          name="prompt"
          options={{
            title: "Prompt",
            headerLeft: () => (
              <View style={{ marginLeft: 16 }}>
                <ThemedText
                  style={{
                    fontSize: 22,
                    fontWeight: 600,
                    color: Colors["light"].primary,
                  }}
                >
                  Prompt
                </ThemedText>
              </View>
            ),
            tabBarIcon: ({ focused }) => (
              <Image
                source={
                  focused
                    ? require("@/assets/icons/Prompt-hi.png")
                    : require("@/assets/icons/Prompt-lo.png")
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
        <Tabs.Screen
          name="tools"
          options={{
            title: "Tools",
            headerLeft: () => (
              <View style={{ marginLeft: 16 }}>
                <ThemedText
                  style={{
                    fontSize: 22,
                    fontWeight: 600,
                    color: Colors["light"].primary,
                  }}
                >
                  Tools
                </ThemedText>
              </View>
            ),
            tabBarIcon: ({ focused }) => (
              <Image
                source={
                  focused
                    ? require("@/assets/icons/Tools-hi.png")
                    : require("@/assets/icons/Tools-lo.png")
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
        <Tabs.Screen
          name="messages"
          options={{
            title: "Messages",
            headerLeft: () => (
              <View style={{ marginLeft: 16 }}>
                <ThemedText
                 numberOfLines={1}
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
            // headerTitle: () => (
            //   <View style={{ marginLeft: 16 }}>
            //     <ThemedText
            //       style={{
            //         fontSize: 22,
            //         fontWeight: 600,
            //         color: Colors["light"].primary,
            //       }}
            //     >
            //       Prompt
            //     </ThemedText>
            //   </View>
            // ),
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
        <Tabs.Screen
          name="profile"
          options={{
            title: "Profile",
            headerLeft: () => (
              <View style={{ marginLeft: 16 }}>
                <ThemedText
                  style={{
                    fontSize: 22,
                    fontWeight: 600,
                    color: Colors["light"].primary,
                  }}
                >
                  Profile
                </ThemedText>
              </View>
            ),
            tabBarIcon: ({ focused }) => (
              <Image
                source={
                  focused
                    ? require("@/assets/icons/Profile-hi.png")
                    : require("@/assets/icons/Profile-lo.png")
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

        {/* <Tabs.Screen
           name="see-prompt"
           options={{
            title: seeHeader,
            tabBarIcon: () => null,
            tabBarStyle:{
              display: "none"
            },
            tabBarActiveTintColor: Colors['light'].primary,
            tabBarInactiveTintColor: Colors['light'].grayUnfocused,
          }}
         /> */}
      </Tabs>
    </>
  );
}
