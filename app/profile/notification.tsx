import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Entypo } from "@expo/vector-icons";
import { router, Stack } from "expo-router";
import { useContext, useEffect, useState } from "react";
import {
  FlatList,
  Image,
  Modal,
  RefreshControl,
  ScrollView,
  StyleSheet,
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
import {
  getNotificationSettings,
  setNotificationSettings,
} from "@/constants/notificationService";
import { Key } from "iconsax-react-native";
import { ThemedText } from "@/components/ThemedText";

const MemberDetails = () => {
  const colorScheme = useColorScheme();
  const { setChat, setChatTheme, setTopics, seeHeader } =
    useContext(GlobalContext);

  const [idSelector, setSelector] = useState("");
  const [member, setMember] = useState("");
  const [loading, setLoading] = useState<boolean>(false);
  const [pushNotification, setPushNotification] = useState(false);
  const [messages, setMessages] = useState<boolean>(false);
  const [invites, setInvites] = useState<boolean>(false);
  const [assignedTasks, setAssignedTasks] = useState<boolean>(false);
  const [completedTasks, setCompletedTasks] = useState<boolean>(false);
  const [settings, setSettings] = useState<any[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const fetchNotificationSettings = async () => {
    // setRefreshing(true);
    try {
      const res = await getNotificationSettings();
      if (res) {
        setPushNotification(res.notificationSetting.inviteNotification);
        setMessages(res.notificationSetting.allNotification);
        setInvites(res.notificationSetting.inviteNotification);
        setAssignedTasks(res.notificationSetting.taskNotification);
        setCompletedTasks(res.notificationSetting.taskNotification);
      }
      console.log(
        "NOTIFICATION SETTING SUCCESS::::::",
        res.notificationSetting.taskNotification
      );
      // setRefreshing(false);
    } catch (err) {
      console.log("NOTIFICATION SETTING ERROR::::::", err);
      // setRefreshing(false);
    }
  };

  const postNotificationSettings = async (key: string, value: boolean) => {
    const newSettings = {
      allNotification: messages,
      pushNotification: pushNotification,
      inviteNotification: invites,
      taskNotification: assignedTasks,
      [key]: value,
    };
    try {
      const res = await setNotificationSettings(newSettings);
      if (res) {
        fetchNotificationSettings();
      }
      console.log(
        "POST NOTIFICATION SETTING SUCCESS::::::",
        res.notificationSetting
      );
    } catch (err) {
      console.log("NOTIFICATION SETTING ERROR::::::", err);
    }
  };

  useEffect(() => {
    fetchNotificationSettings();
  }, []);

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
              onPress={() => router.push("/(dashboard)/profile/my-profile")}
            >
              <Entypo name="chevron-left" size={24} color="#000" />
            </TouchableOpacity>
          ),
          headerShadowVisible: true,
          headerTitle: () => (
            <View style={{ paddingLeft: 16 }}>
              <ThemedText style={{ fontSize: 14, fontWeight: 600, color: "black" }}>
                Notification Preference
              </ThemedText>
            </View>
          ),
          headerTitleAlign: "left",
        }}
      />

      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={fetchNotificationSettings} />
        }
        style={styles.safeContainer}
      >
        <View style={styles.container}>
          <ToggleSwitch
            label="Enable push notification"
            value={pushNotification}
            onChange={(value) => {
              setPushNotification(value);
              console.log("THE CONESOLE LOGGING VALUE::::::", value);
              postNotificationSettings('pushNotification',value);
              // console.log("THE CONESOLE LOGGING VALUE::::::", value);
            }}
          />
          <ToggleSwitch
            label="Turn on all messages notification"
            value={messages}
            onChange={(value) => {
              setMessages(value);
              postNotificationSettings('allNotification',value);
              // console.log("THE CONESOLE LOGGING VALUE::::::", value);
            }}
          />
          <ToggleSwitch
            label="Receive notification for assigned tasks"
            value={assignedTasks}
            onChange={(value) => {
              setAssignedTasks(value);
              postNotificationSettings('taskNotification',value);
              // console.log("THE CONESOLE LOGGING VALUE::::::", value);
            }}
          />
          <ToggleSwitch
            label="Receive notification for completed tasks"
            value={completedTasks}
            onChange={(value) => {
              setCompletedTasks(value);
              postNotificationSettings('taskNotification',value);
              // console.log("THE CONESOLE LOGGING VALUE::::::", value);
            }}
          />
          <ToggleSwitch
            label="Get notified when your invites gets accepted"
            value={invites}
            onChange={(value) => {
              setInvites(value);
              postNotificationSettings('inviteNotification',value);
              // console.log("THE CONESOLE LOGGING VALUE::::::", value);
            }}
          />
        </View>
      </ScrollView>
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
    paddingBottom: 6,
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
