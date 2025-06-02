import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { useCallback, useContext, useEffect, useState } from "react";
import CategorySelector from "@/components/messages/CategorySelector";
import { Colors } from "@/constants/Colors";
import { LIST_DATA } from "@/constants/data";
import ListItemCard from "@/components/messages/ListItemCard";
import ToolsCard from "@/components/messages/ToolsCard";
import PromptCard from "@/components/messages/PromptCard";
import MessageCard from "@/components/messages/MessageCard";
import { GlobalContext } from "@/context/context";
import { router } from "expo-router";
import { useMessagesStore } from "@/store/messages";
import { getChatrooms } from "@/constants/messageService";
import { RefreshControl } from "react-native";
import ably from "@/lib/ably";
import { useAuthStore } from "@/store/auth";
import { useAblyMessage } from "@/hooks/useAblyMessage";
import { Entypo } from "@expo/vector-icons";

const MessagesHome = () => {
  const [cat, setCat] = useState("All");
  const { setChat, setChatTheme, rmId } = useContext(GlobalContext);
  // const [ chatRooms, setChatRooms ] = useState([])
  const { rooms, setRooms } = useMessagesStore();
  const { userProfile } = useAuthStore();

  const [refreshing, setRefreshing] = useState(false);
  const { loChat, setLoChat } = useAblyMessage(rmId );

  const handleTasks = (item: any) => {
    // router.push("/")
    alert("This frontend for this feature will be available very soon");
  };

  const handleChats = (item: any) => {
    router.push("/messages/message");
    setChat(item);
    setChatTheme(4);
  };

  const handlePrompts = (item: any) => {
    router.push("/(chat)/chat");
    setChat(item);
    setChatTheme(4);
  };

  const fetchChatRooms = async () => {
    let newArr: any = [];
    try {
      const response = await getChatrooms();
      console.log("ROOMS SUCCESS::::::", response.rooms[0]);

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

  const onRefresh = useCallback(async () => {
    setRefreshing(true);

    try {
      // call your data fetch function here
      await fetchChatRooms(); // or fetchDashboardData()
      // await fetchTasks();
    } catch (error) {
      console.error("Refresh failed:", error);
    } finally {
      setRefreshing(false);
    }
  }, []);

  console.log("THE CHANGED ROOMS:::::::", rooms)
  useEffect(() => {
  }, [])



  return (
    <SafeAreaView style={styles.safeContainer}>
      <View style={styles.fabWrapper}>
            <TouchableOpacity style={styles.fab}>
              <Entypo name="plus" size={24} color={Colors["light"].primary} />
            </TouchableOpacity>
          </View>
      <CategorySelector
        onSelectCategory={(cate) => {
          setCat(cate);
        }}
      />

      {cat === "All" && rooms !== null && rooms !== '[Function anonymous]' && (
        <FlatList
          showsVerticalScrollIndicator={false}
          data={rooms}
          keyExtractor={(item, idx: any) => idx}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          renderItem={({ item }) => (
            <View>
              {item.room.type === "Tools" && (
                <TouchableOpacity onPress={() => handleTasks(item)}>
                  <ToolsCard item={item} />
                </TouchableOpacity>
              )}
              {item.room.type === "PROMPT" && (
                <TouchableOpacity onPress={() => handlePrompts(item)}>
                  <PromptCard item={item} />
                </TouchableOpacity>
              )}
              {item.room.type === "Messages" && (
                <TouchableOpacity onPress={() => handleChats(item)}>
                  <MessageCard item={item} />
                </TouchableOpacity>
              )}
            </View>
          )}
        />
      )}
      {cat === "Chat" && rooms !== null && (
        <FlatList
          showsVerticalScrollIndicator={false}
          data={rooms}
          keyExtractor={(itemm, idx: any) => idx}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          renderItem={({ item }) => (
            <View>
              {item.room.type === "Messages" && (
                <TouchableOpacity onPress={() => handleChats(item)}>
                  <MessageCard item={item} />
                </TouchableOpacity>
              )}
            </View>
          )}
        />
      )}
      {cat === "Task" && rooms !== null && (
        <FlatList
          showsVerticalScrollIndicator={false}
          data={LIST_DATA}
          keyExtractor={(item, idx: any) => idx}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          renderItem={({ item }) => (
            <View>
              {item.tag === "Tools" && (
                <TouchableOpacity onPress={() => handleTasks(item)}>
                  <ToolsCard item={item} />
                </TouchableOpacity>
              )}
            </View>
          )}
        />
      )}
      {cat === "Prompt" && rooms !== null && (
        <FlatList
          showsVerticalScrollIndicator={false}
          data={rooms}
          keyExtractor={(item, idx: any) => idx}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          renderItem={({ item }) => (
            <View>
              {item.room.type === "PROMPT" && (
                <TouchableOpacity onPress={() => handlePrompts(item)}>
                  <PromptCard item={item} />
                </TouchableOpacity>
              )}
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
};

export default MessagesHome;

const styles = StyleSheet.create({
  safeContainer: {
    backgroundColor: Colors["light"].background,
    flex: 1,
  },
  fabWrapper: {
    position: "absolute",
    bottom: 20,
    right: 20,
  },
  fab: {
    width: 50,
    height: 50,
    borderRadius: 102,
    backgroundColor: Colors["light"].primaryLight,
    zIndex: 9999,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "rgba(0, 0, 0, 0.25)",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
});
