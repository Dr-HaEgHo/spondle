import {
  View,
  SafeAreaView,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  ImageSourcePropType,
  Text,
} from "react-native";
import { FC, useCallback, useContext, useEffect, useState } from "react";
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
import {
  creatOrGetRoom,
  getChatrooms,
  getChatroomsById,
} from "@/constants/messageService";
import { RefreshControl } from "react-native";
import ably from "@/lib/ably";
import { useAuthStore } from "@/store/auth";
import { useAblyMessage } from "@/hooks/useAblyMessage";
import { Entypo } from "@expo/vector-icons";
import AntDesign from "@expo/vector-icons/AntDesign";
import { ThemedText } from "@/components/ThemedText";
import Loader from "@/components/ui/Loader";
import FullScreenLoader from "@/components/ui/FullScreenLoader";

const dummy = require("@/assets/icons/Profile-lo.png");

export interface NameCardProps {
  image: string;
  id: string;
  role: string;
  name: string;
  handlePress: (role: string) => void;
}

export const NameCard: FC<NameCardProps> = ({
  image,
  id,
  role = "",
  name = "",
  handlePress,
}) => {
  const { userProfile } = useAuthStore();

  return (
    <TouchableOpacity
      onPress={() => handlePress(id)}
      style={{
        flexDirection: "row",
        gap: 10,
        display: userProfile.id === id ? "none" : "flex",
      }}
    >
      <View
        style={{
          height: 30,
          width: 30,
          borderRadius: 30,
          overflow: "hidden",
          backgroundColor: "#D9d9d9",
          gap: 16,
        }}
      >
        <Image
          source={{ uri: image }}
          style={{
            width: "100%",
            height: "100%",
            resizeMode: "contain",
          }}
        />
      </View>
      <View>
        <ThemedText
          style={{
            fontSize: 14,
            lineHeight: 14,
            fontWeight: 600,
            color: Colors["light"].neutral700,
            marginBottom: 2,
          }}
        >
          {role}
        </ThemedText>
        <ThemedText
          style={{
            fontSize: 12,
            lineHeight: 12,
            fontWeight: 400,
            color: Colors["light"].neutral500,
          }}
        >
          {name}
        </ThemedText>
      </View>
    </TouchableOpacity>
  );
};

const MessagesHome = () => {
  const [cat, setCat] = useState("All");
  const [refreshing, setRefreshing] = useState(false);
  const [openPopup, setOpenPopup] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [ loadingPrompt, setLoadingPrompt ] = useState<boolean>(false);

  const { setChat, setChatTheme, rmId, setUserMsg, messages } = useContext(GlobalContext);
  // const [ chatRooms, setChatRooms ] = useState([])
  const { rooms, setRooms } = useMessagesStore();
  const { userProfile } = useAuthStore();

  // const { loChat, setLoChat } = useAblyMessage(rmId);
  const { familyMembers } = useMessagesStore();

  const handleTasks = (item: any) => {
    // router.push("/")
    alert("This feature will be available very soon");
  };

  const handleChats = (item: any) => {
    router.push("/messages/message");
    setUserMsg(item);
    setChatTheme(4);
  };

  const handlePrompts = (item: any) => {
    router.push("/(chat)/chat");
    setChat(item);
    setChatTheme(4);
  };

  const fetchChatRoomsById = async (
    name: string,
    id: string,
    photoUrl: string
  ) => {
    setOpenPopup(false);
    let data: any = {};
    if (!id) return;
    try {
      const res = await creatOrGetRoom(id);
      console.log(
        "FIND ROOM BY ID SUCCESS::::::",
        res.room.RoomUsers[0].roomId
      );
      if (res) {
        const room = res.room;
        data = {
          id: room.id,
          firstName: name,
          photoUrl: photoUrl,
          roomId: res.room.RoomUsers[0].roomId,
        };
        handleChats(data);
      }
    } catch (err: any) {
      console.log("FIND ROOM BY ID ERROR::::::", err);
      setUserMsg(null);
    }
  };

  const fetchChatRooms = async () => {
    let newArr: any = [];
    setLoading(true);
    try {
      const response = await getChatrooms();
      console.log("ROOMS SUCCESS OF THE TYPE::::::", response.rooms);

      if (response && response.rooms) {
        newArr = response.rooms
          .map((item: any) => ({ ...item, tag: "Messages" }))
          .sort((a: any, b: any) => {
            new Date(b.lastViewedAt).getTime() -
              new Date(a.lastViewedAt).getTime();
            // console.log("THIS IS THE LAST VIEWED AT:::::");
          }); // 👈 Sort descending
      }
      // console.log("ROOMS INFORMATION:::::", response)
      setRooms(newArr);
      setLoading(false);
      
    } catch (err) {
      setLoading(false);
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

  // console.log("THE CHANGED ROOMS:::::::", rooms);
  useEffect(() => {
    fetchChatRooms();
  }, [messages]);

  return (
    <>
      {/* {loading && (
        <View style={styles.loader}>
        </View>
      )
      } */}
      {/* <FullScreenLoader visible={loading} title="Spondle is loading your messages..."/> */}
      <FullScreenLoader visible={loadingPrompt} title="Spondle is loading your chats..."/>
      <SafeAreaView style={styles.safeContainer}>
        <View style={styles.fabWrapper}>
          <TouchableOpacity
            onPress={() => {
              setOpenPopup(!openPopup);
            }}
            style={styles.fab}
          >
            {/* <Entypo name="plus" size={24} color={Colors["light"].primary} /> */}
            <AntDesign
              name="message1"
              size={24}
              color={Colors["light"].primary}
            />
          </TouchableOpacity>

          {/* MEMBERS DISPLAY CARD */}
          <View
            style={{
              // width: 167,
              paddingHorizontal: 8,
              backgroundColor: Colors["light"].neutral50,
              borderRadius: 20,
              marginBottom: 20,
              gap: 14,
              overflow: "hidden",
              paddingVertical: openPopup === true ? 6 : 0,
              paddingBottom: openPopup === true ? 12 : 0,
              height: openPopup === true ? "auto" : 0,
            }}
          >
            <ThemedText
              style={{
                textAlign: "center",
                paddingVertical: 5,
                paddingHorizontal: 45,
                fontSize: 14,
                fontWeight: 400,
                lineHeight: 14,
                borderBottomWidth: 1,
                borderBottomColor: Colors["light"].borderGrayLighter,
                color: Colors["light"].neutral500,
              }}
            >
              Send a message
            </ThemedText>

            {familyMembers === null ? (
              <View>
                <ThemedText>Invite a family member</ThemedText>
              </View>
            ) : (
              familyMembers.map((item: any, idx: number) => (
                <NameCard
                  handlePress={() =>
                    fetchChatRoomsById(item.firstName, item.id, item.photoUrl)
                  }
                  id={item.id}
                  key={idx}
                  image={item.photoUrl}
                  role={"Role"}
                  name={`${item.firstName} ${item.lastName}`}
                />
              ))
            )}
          </View>
        </View>
        {/* <CategorySelector
          onSelectCategory={(cate) => {
            setCat(cate);
          }}
        /> */}

          {refreshing && <Loader  />}
        {cat === "All" && rooms !== null && (
          <FlatList
            showsVerticalScrollIndicator={false}
            data={rooms}
            keyExtractor={(item, idx: any) => idx}
            refreshControl={
              <RefreshControl refreshing={false} onRefresh={onRefresh} />
            }
            renderItem={({ item }) => (
              <View>
                {item.type === "Tools" && (
                  <TouchableOpacity onPress={() => handleTasks(item)}>
                    <ToolsCard item={item} />
                  </TouchableOpacity>
                )}
                {item.type === "PROMPT" && (
                  <TouchableOpacity onPress={() => handlePrompts(item)}>
                    <PromptCard setLoading={setLoadingPrompt} item={item} />
                  </TouchableOpacity>
                )}
                {item.type === "CHAT" && (
                  <TouchableOpacity onPress={() => handleChats(item)}>
                    <MessageCard item={item} />
                  </TouchableOpacity>
                )}
              </View>
            )}
          />
        )}
        {/* {cat === "Chat" && rooms !== null && (
          <FlatList
            showsVerticalScrollIndicator={false}
            data={rooms}
            keyExtractor={(itemm, idx: any) => idx}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            renderItem={({ item }: { item: any }) => (
              <View>
                {item.type === "CHAT" && (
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
                {item.type === "PROMPT" && (
                  <TouchableOpacity onPress={() => handlePrompts(item)}>
                    <PromptCard setLoading={setLoading} item={item} />
                  </TouchableOpacity>
                )}
              </View>
            )}
          />
        )} */}
      </SafeAreaView>
    </>
  );
};

export default MessagesHome;

const styles = StyleSheet.create({
  safeContainer: {
    backgroundColor: Colors["light"].background,
    flex: 1,
    // position: "relative"
  },
  fabWrapper: {
    position: "absolute",
    zIndex: 999,
    bottom: 20,
    right: 20,
    flexDirection: "row-reverse",
    alignItems: "flex-end",
    gap: 6,
    display: "none"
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
  loader: {
    // backgroundColor: "orange",
    flex: 1,
    width: "100%",
    height: "100%",
    position: "absolute",
    zIndex: 9999,
    top: 0,
    left: 0,
  },
});
