import { View, Text, SafeAreaView, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import { useContext, useEffect, useState } from "react";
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

const MessagesHome = () => {
  const [cat, setCat] = useState("All");
  const {setChat, setChatTheme} = useContext(GlobalContext)
  // const [ chatRooms, setChatRooms ] = useState([])
  const { rooms } = useMessagesStore()

  const handleTasks = (item:any) => {
    // router.push("/")
    alert("This frontend for this feature will be available very soon")
  }
  
  const handleChats = (item:any) => {
    router.push("/messages/message")
    setChat(item)
    setChatTheme(4)
  }

  const handlePrompts = (item: any) => {
    router.push("/(chat)/chat") 
    setChat(item)
    setChatTheme(4)
  }

  // console.log("ZUST ROOMS:::::", rooms[6])

  // useEffect(() => {
  //   let arr = []
  //   if(rooms.length){
  //     arr = rooms.map((item: any) => ({...item, tag: "Messages"}))
  //   }
  // }, [])

  return (
    <SafeAreaView style={styles.safeContainer}>
      <CategorySelector onSelectCategory={(cate) => {
        setCat(cate)
      }} />

      {cat === "All" && rooms !== null && (
        <FlatList showsVerticalScrollIndicator={false}
          data={rooms}
          keyExtractor={(item, idx:any) => idx}
          renderItem={( {item }) => (
            <View>
              {item.type === "Tools" && (
                <TouchableOpacity onPress={() => handleTasks(item)}>
                  <ToolsCard item={item} />
                </TouchableOpacity>
              )}
              {item.room.type === "PROMPT" && (
                <TouchableOpacity onPress={() => handlePrompts(item)}>
                  <PromptCard item={item} />
                </TouchableOpacity>
              )}
              {item.type === "Messages" && (
                <TouchableOpacity onPress={() => handleChats(item)}>
                  <MessageCard item={item} />
                </TouchableOpacity>
              )}
            </View>
          )}
        />
      )}
      {cat === "Chat" && rooms!== null && (
        <FlatList showsVerticalScrollIndicator={false}
          data={rooms}
          keyExtractor={(itemm, idx: any) => idx}
          renderItem={({ item }) => (
            <View>
              {item.type === "Messages" && (
                <TouchableOpacity onPress={() => handleChats(item)}>
                  <MessageCard item={item} />
                </TouchableOpacity>
              )}
            </View>
          )}
        />
      )}
      {cat === "Task" && rooms !== null &&(
        <FlatList showsVerticalScrollIndicator={false}
          data={LIST_DATA}
          keyExtractor={(item, idx: any) => idx}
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
        <FlatList showsVerticalScrollIndicator={false}
          data={rooms}
          keyExtractor={(item, idx: any) => idx}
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
});
