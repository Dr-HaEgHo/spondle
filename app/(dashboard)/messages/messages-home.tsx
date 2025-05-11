import { View, Text, SafeAreaView, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import { useContext, useState } from "react";
import CategorySelector from "@/components/messages/CategorySelector";
import { Colors } from "@/constants/Colors";
import { LIST_DATA } from "@/constants/data";
import ListItemCard from "@/components/messages/ListItemCard";
import ToolsCard from "@/components/messages/ToolsCard";
import PromptCard from "@/components/messages/PromptCard";
import MessageCard from "@/components/messages/MessageCard";
import { GlobalContext } from "@/context/context";
import { router } from "expo-router";

const MessagesHome = () => {
  const [cat, setCat] = useState("All");
  const {setChat, setChatTheme} = useContext(GlobalContext)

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

  return (
    <SafeAreaView style={styles.safeContainer}>
      <CategorySelector onSelectCategory={(cate) => {
        setCat(cate)
      }} />

      {cat === "All" && (
        <FlatList showsVerticalScrollIndicator={false}
          data={LIST_DATA}
          keyExtractor={(item, idx:any) => idx}
          renderItem={({ item }) => (
            <View>
              {item.tag === "Tools" && (
                <TouchableOpacity onPress={() => handleTasks(item)}>
                  <ToolsCard item={item} />
                </TouchableOpacity>
              )}
              {item.tag === "Prompts" && (
                <TouchableOpacity onPress={() => handlePrompts(item)}>
                  <PromptCard item={item} />
                </TouchableOpacity>
              )}
              {item.tag === "Messages" && (
                <TouchableOpacity onPress={() => handleChats(item)}>
                  <MessageCard item={item} />
                </TouchableOpacity>
              )}
            </View>
          )}
        />
      )}
      {cat === "Chat" && (
        <FlatList showsVerticalScrollIndicator={false}
          data={LIST_DATA}
          keyExtractor={(itemm, idx: any) => idx}
          renderItem={({ item }) => (
            <View>
              {item.tag === "Messages" && (
                <TouchableOpacity onPress={() => handleChats(item)}>
                  <MessageCard item={item} />
                </TouchableOpacity>
              )}
            </View>
          )}
        />
      )}
      {cat === "Task" && (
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
      {cat === "Prompt" && (
        <FlatList showsVerticalScrollIndicator={false}
          data={LIST_DATA}
          keyExtractor={(item, idx: any) => idx}
          renderItem={({ item }) => (
            <View>
              {item.tag === "Prompts" && (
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
