import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Entypo } from "@expo/vector-icons";
import { router, Stack } from "expo-router";
import { useCallback, useContext, useEffect, useState } from "react";
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import {
  partnerPrompts,
} from "@/constants/data";
import { chat, GlobalContext } from "@/context/context";
import { useFindData } from "@/hooks/useFindData";
import { Colors } from "@/constants/Colors";
import { NotificationModal } from "@/components/ui/NotificationModal";
import UploadAvatar from "@/components/profile/UploadAvatar";
import NotificationNudgeCard from "@/components/notifications/NotificationNudgeCard";
import { getNotifications } from "@/constants/notificationService";
import NotificationCardLoader from "@/components/notifications/NotificationCardLoader";
import Toast from "react-native-toast-message";

const Notifications = () => {
  const colorScheme = useColorScheme();
  const { setChat, setChatTheme, setTopics, seeHeader } =
    useContext(GlobalContext);

  const [idSelector, setSelector] = useState("");
  const [member, setMember] = useState("");
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [notifications, setNotifiations] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);

    // Simulate network request
    setTimeout(() => {
      // You could fetch new data here
      fetchNotifications();
      setRefreshing(false);
    }, 400);
  }, []);

  const result = useFindData(partnerPrompts, "selector", idSelector);

  const handleChats = (data: any, sel: string) => {
    const result = data.find((item: chat) => item.selector === sel);
    setChat(result);
  };

  const fetchNotifications = async () => {
    setLoading(true);
    try {
      const response = await getNotifications();
      console.log("NOTIFICATIONS:::::::", response)
      setNotifiations(response.notifications)
      setLoading(false);
    } catch (err: any) {
      // loading
      console.log("NOTIFICATIONS:::::::", err)
      Toast.show({
        type: "error",
        text1: err.toString(),
      });
      setLoading(false);
    }
  };

  useEffect(() => {
    if (member === "other") {
      setOpen(true);
    }
  }, [member]);

  useEffect(() => {
    fetchNotifications()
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
        {loading ? (
          [1, 2, 3].map((_, idx: number) => (
            <NotificationCardLoader key={idx} />
          ))
        ) : notifications !== null ? (
          <FlatList
            showsVerticalScrollIndicator={false}
            data={notifications}
            keyExtractor={(item: any, index) => item.id}
            renderItem={({item}) => (
              <NotificationNudgeCard
                // initial={item}
                message={item.content}
                url={item.url}
                onView={() => console.log("View pressed")}
                onCancel={() => console.log("Cancel pressed")}
              />
            )}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
          />
        ) : (
          <></>
        )}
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
