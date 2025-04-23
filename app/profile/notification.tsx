import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Entypo } from "@expo/vector-icons";
import { router, Stack } from "expo-router";
import React, { useContext, useEffect, useState } from "react";
import {
  FlatList,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import { familyMembers, partnerPrompts, userProfiles } from "@/constants/data";
import { chat, GlobalContext } from "@/context/context";
import { useFindData } from "@/hooks/useFindData";
import { Colors } from "@/constants/Colors";
import { Dropdown } from "@/components/ui/DropDownInput";
import { NotificationModal } from "@/components/ui/NotificationModal";
import MemberDetailCard from "@/components/profile/MemberDetailCard";
import UploadAvatar from "@/components/profile/UploadAvatar";
import ToggleSwitch from "@/components/profile/ToggleSwitch";

const MemberDetails = () => {
  const colorScheme = useColorScheme();
  const { setChat, setChatTheme, setTopics, seeHeader } =
    useContext(GlobalContext);

  const [idSelector, setSelector] = useState("");
  const [member, setMember] = useState("");
  const [pushNotification, setPushNotification] = useState(false);

  const result = useFindData(partnerPrompts, "selector", idSelector);

  const handleChats = (data: any, sel: string) => {
    const result = data.find((item: chat) => item.selector === sel);
    setChat(result);
  };

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          headerLeft: () => (
            <TouchableOpacity
              style={{
                marginLeft: 24,
                position: "relative",
              }}
              onPress={() => router.push('/(dashboard)/profile/my-profile')}
            >
              <Entypo name="chevron-left" size={24} color="#000" />
            </TouchableOpacity>
          ),
          headerShadowVisible: true,
          headerTitle: () => (
            <View style={{ paddingLeft: 16 }}>
              <Text style={{ fontSize: 18, fontWeight: 600 }}>
                Notification Preference
              </Text>
            </View>
          ),
          headerTitleAlign: "left",
        }}
      />

      <View style={styles.safeContainer}>
        <View style={styles.container}>
          <ToggleSwitch label="Enable push notification" value={!pushNotification} />
          <ToggleSwitch label="Turn on all messages notification" value={!pushNotification} />
          <ToggleSwitch label="Receive notification for assigned tasks" value={!pushNotification} />
          <ToggleSwitch label="Receive notification for completed tasks" value={!pushNotification} />
          <ToggleSwitch label="Get notified when your invites gets accepted" value={pushNotification} />
        </View>
      </View>
    </>
  );
};

export default MemberDetails;

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 20,
    backgroundColor: Colors["light"].background,
    paddingBottom: 80,
    gap: 4,

    // backgroundColor: "purple"
  },
  container: {
    borderColor: Colors["light"].profileBorder,
    backgroundColor: Colors["light"].profileBg,
    borderWidth: 1,
    borderRadius: 10,
    overflow: "hidden",
    gap: 9,
    paddingBottom: 6
  },
  names: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  flatContainer: {
    flexDirection: "column",
    justifyContent: "space-between",
    gap: 0,
    marginTop: 0,
    width: "100%",
    // backgroundColor: "brown",
  },
  seeAll: {
    color: "#6B7280",
    backgroundColor: "orange",
    width: 100,
    textAlign: "right",
  },
  item: {
    margin: 8,
    backgroundColor: "#eee",
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
  },
  text: {
    fontWeight: "600",
    fontSize: 16,
  },
  label: {
    marginTop: 8,
    color: "#333",
    fontSize: 14,
    fontWeight: "600",
  },
  buttons: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: Colors["light"].background,
    paddingTop: 20,
    paddingBottom: 40,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 12,
    maxHeight: "60%",
    padding: 10,
  },
});
