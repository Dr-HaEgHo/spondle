import { useContext, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  ScrollView,
} from "react-native";
import { router, Stack } from "expo-router";
import { chatThemes, Colors } from "@/constants/Colors";
import { GlobalContext } from "@/context/context";
import { ChatBubble } from "@/components/chats/ChatBubble";
import Ionicons from "@expo/vector-icons/Ionicons";
import Entypo from "@expo/vector-icons/Entypo";
import { useFindData } from "@/hooks/useFindData";
import { msgStyles } from "@/components/messages/MessageCard";

const uri =
  "https://s3-alpha-sig.figma.com/img/ba88/eb7b/4357ccf260ffcb69e9a74820541e8969?Expires=1745798400&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=GdVdtes1zT8cUV6hzU~cMXgqb2mtSmLGsk7KbNPK4haY0WFXjymIjKMKJnPd5XZTq88RB2tm20NyUunnB6tKk9OqemUFRXhh7gCPBPw~Qq0RVZtY6bswJjN9u6JItOGMLbaqf-nVtjXt~jFI3aXTnl2hHeblyh9Bcg2bGrIuNiJrX~HowulHtO3PXaNP~txWmF~mDYX0ZgTzWHKUIyZlVUAQqx7LivYMf8TD9V73QASHjkNIOkv10RvLlrgDpS8IHHTzAdJDe9MqxEqas-ZLOb3OlMzRdShjzVvbR3xgkdt0ZTF~Lv7-nQrPdceWQs5rQNBKLQm4L9ZsziHaw3XiAQ__";

const Chat: React.FC = () => {
  const [message, setMessage] = useState("");
  const { chatTheme, chat } = useContext(GlobalContext);

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          headerStyle: {
            backgroundColor: Colors["light"].background, // change to your desired color
          },
          headerLeft: () => (
            <TouchableOpacity
              style={{
                marginLeft: 24,
                position: "relative",
              }}
              onPress={() => router.back()}
            >
              <Entypo
                name="chevron-left"
                size={24}
                color={Colors["light"].foreground}
              />
            </TouchableOpacity>
          ),
          headerTitle: () => (
            <View style={styles.headerContainer}>
              <View style={msgStyles.imageView}>
                <Image source={chat?.icon} style={msgStyles.icon} />
                <View style={msgStyles.indicator}></View>
              </View>

              <Text
                style={msgStyles.title}
                numberOfLines={2}
                ellipsizeMode="tail"
              >
                {chat?.title}
              </Text>
            </View>
          ),
          headerTitleAlign: "left",
          headerRight: () => null,
          headerShadowVisible: false,
        }}
      />
      <View style={styles.container}>
        {/* Header */}
        <ScrollView  showsVerticalScrollIndicator={false} showsHorizontalScrollIndicator={false} style={styles.scrollView}>
          {/* Conversation Prompt */}
          <Text style={styles.prompt}>Today</Text>

          {chat?.chats &&
            chat.chats.map((item, idx: number) => (
              <ChatBubble
                key={idx}
                avatar={{ uri: uri }}
                sender={item.sender}
                messageStyle={{ color: chatThemes[chatTheme].bubbleText }}
                emoji={{ color: chatThemes[chatTheme].emoji }}
                emojiWrapper={{ borderColor: chatThemes[chatTheme].emoji }}
                message="Maybe visit the park? We’ve not taken the kids out in a while"
                onPressEmoji={() => console.log("Emoji clicked")}
                // bubbleStyle={{ backgroundColor: chatThemes[chatTheme].bubble }}
              />
            ))}
        </ScrollView>

        {/* Nudge Button */}
        {/* {chat?.chats && chat?.chats.length <= 1 && (
          <TouchableOpacity
            style={[
              styles.nudgeButton,
              { backgroundColor: chatThemes[chatTheme].sendButton },
            ]}
          >
            <Text style={[styles.nudgeButtonText, {}]}>
              Nudge your partner to give a response
            </Text>
          </TouchableOpacity>
        )} */}

        {/* Input Field */}
        <View
          style={[
            styles.inputContainer,
            {
              backgroundColor: chatThemes[chatTheme].inputBg,
              borderColor: chatThemes[chatTheme].inputBorder,
            },
          ]}
        >
          <TextInput
            style={styles.input}
            placeholder="Type Response"
            value={message}
            onChangeText={setMessage}
          />
          <TouchableOpacity style={styles.sendButton}>
            {/* <Image
              source={require("@/assets/icons/send.png")}
              style={styles.sendImage}
            /> */}
            <Ionicons
              name="send"
              size={20}
              color={chatThemes[chatTheme].sendButton}
            />
            {/* <Codicon name="codicon-save" size={30} color="#000" /> */}
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: "row",
    paddingVertical: 12,
    paddingHorizontal: 14,
    alignItems: "center",
    borderBottomWidth: 0.5,
    borderBottomColor: "#eee",
    flex: 1,
  },
  container: {
    flexGrow: 1,
    backgroundColor: Colors["light"].background,
  },
  header: {
    padding: 30,
    marginBottom: 52,
  },
  headerText: {
    color: "#fff",
    fontSize: 22,
    fontWeight: 500,
    width: "60%",
  },
  imageView: {
    position: "absolute",
    right: 0,
    bottom: -30,
    width: 147,
    height: 146,
    // backgroundColor: "blue"
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
    // backgroundColor:"orange"
  },
  prompt: {
    fontSize: 12,
    color: Colors["light"].chatDay,
    marginBottom: 20,
    marginTop: 17,
    textAlign: "center",
  },
  scrollView: {
    backgroundColor: Colors["light"].background,
    paddingHorizontal: 16,
  },
  messageRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginBottom: 30,
  },
  messageBubble: {
    backgroundColor: "#E5D7FA",
    borderRadius: 20,
    padding: 15,
    maxWidth: "75%",
  },
  messageText: {
    color: "#333",
    fontSize: 14,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginLeft: 10,
  },
  nudgeButton: {
    backgroundColor: "#8959C6",
    paddingVertical: 14,
    borderRadius: 20,
    alignItems: "center",
    marginHorizontal: 34,
    marginBottom: 78,
  },
  nudgeButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderColor: "#ccc",
    borderWidth: 1,
    marginBottom: 34,
    marginHorizontal: 24,
    borderRadius: 16,
    paddingHorizontal: 15,
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 14,
    color: "#9CA3AF",
  },
  sendButton: {
    backgroundColor: "#fff",
    borderRadius: 20,
    marginLeft: 10,
  },
  sendImage: {
    width: 20,
    height: 20,
  },
});

export default Chat;
