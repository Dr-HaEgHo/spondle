import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Entypo } from "@expo/vector-icons";
import { router, Stack } from "expo-router";
import { useContext, useEffect, useState } from "react";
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
import { familyMembers, notifications, partnerPrompts, userProfiles } from "@/constants/data";
import { chat, GlobalContext } from "@/context/context";
import { useFindData } from "@/hooks/useFindData";
import { Colors } from "@/constants/Colors";
import { Dropdown } from "@/components/ui/DropDownInput";
import { NotificationModal } from "@/components/ui/NotificationModal";
import MemberDetailCard from "@/components/profile/MemberDetailCard";
import UploadAvatar from "@/components/profile/UploadAvatar";
import NotificationNudgeCard from "@/components/notifications/NotificationNudgeCard";

const Notifications = () => {
  const colorScheme = useColorScheme();
  const { setChat, setChatTheme, setTopics, seeHeader } =
    useContext(GlobalContext);

  const [idSelector, setSelector] = useState("");
  const [member, setMember] = useState("");
  const [open, setOpen] = useState(false);

  const result = useFindData(partnerPrompts, "selector", idSelector);

  const handleChats = (data: any, sel: string) => {
    const result = data.find((item: chat) => item.selector === sel);
    setChat(result);
  };

  useEffect(() => {
    if (member === "other") {
      setOpen(true);
    }
  }, [member]);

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
              onPress={() => router.back()}
            >
              <Entypo name="chevron-left" size={24} color="#000" />
            </TouchableOpacity>
          ),
          headerShadowVisible: true,
          headerTitle: () => (
            <View style={{ paddingLeft: 16 }}>
              <Text style={{ fontSize: 18, fontWeight: 600 }}>
                Notifications
              </Text>
            </View>
          ),
          headerTitleAlign: "left",
        }}
      />

      <View style={styles.safeContainer}>
        <FlatList showsVerticalScrollIndicator={false}
          data={notifications}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <NotificationNudgeCard
              initial={item.name.split("")[0]}
              message={item.message}
              onView={() => console.log("View pressed")}
              onCancel={() => console.log("Cancel pressed")}
            />
          )}
        />
      </View>

      <NotificationModal
        title="Edit Members details"
        titleStyles={{
          textAlign: "left",
          width: "84%",
          // marginLeft: 24,
          padding: 0,
        }}
        // subtitle="Enable Push Notification"
        visible={open}
        onClose={() => setOpen(false)}
        onEnable={() => {
          setOpen(false);
          // handle permission logic here
        }}
        setClose={setOpen}
        actionStyles={{
          flexDirection: "column",
          paddingHorizontal: 18,
        }}
      >
        <View
          style={{
            marginTop: -20,
            alignItems: "flex-start",
          }}
        >
          <UploadAvatar
            containerStyles={{
              paddingHorizontal: 0,
            }}
          />
          <Input
            label="Name"
            inputStyle={{
              paddingVertical: 2,
            }}
            labelStyle={{
              fontWeight: 500,
              fontSize: 12,
            }}
            containerStyle={{
              marginBottom: 26,
              marginTop: -6,
            }}
            placeholder=""
          />
          <Input
            label="Email Address"
            inputStyle={{
              paddingVertical: 2,
            }}
            labelStyle={{
              fontWeight: 500,
              fontSize: 12,
            }}
            containerStyle={{
              marginBottom: 26,
              marginTop: -6,
            }}
            placeholder=""
          />
        </View>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Button
            title="Save"
            buttonStyle={{
              width: "48%",
              alignSelf: "center",
            }}
            onPress={() => {
              // router.push("/(auth)/signup/interest-topic");
              setOpen(false);
            }}
          />
          <Button
            title="Cancel"
            variant="outline"
            buttonStyle={{
              width: "48%",
              alignSelf: "center",
            }}
            onPress={() => {
              setOpen(false);
              // router.push("/(auth)/signup/interest-topic");
            }}
          />
        </View>
      </NotificationModal>
    </>
  );
};

export default Notifications;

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
    flex: 1,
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
