import { useContext, useEffect, useRef, useState } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Platform,
  Keyboard,
} from "react-native";
import { router, Stack } from "expo-router";
import { chatThemes, Colors } from "@/constants/Colors";
import { GlobalContext } from "@/context/context";
import { ChatBubble } from "@/components/chats/ChatBubble";
import Ionicons from "@expo/vector-icons/Ionicons";
import Entypo from "@expo/vector-icons/Entypo";
import { useFindData } from "@/hooks/useFindData";
import { msgStyles } from "@/components/messages/MessageCard";
import { getChatroomsById, getMessages } from "@/constants/messageService";
import ChatScreenLoader from "@/components/chats/ChatLoader";
import { useAblyChat } from "@/hooks/useAblyChat";
import { useAuthStore } from "@/store/auth";
import { sendMessage } from "@/constants/promptService";
import { ThemedText } from "@/components/ThemedText";

const uri =
  "https://s3-alpha-sig.figma.com/img/ba88/eb7b/4357ccf260ffcb69e9a74820541e8969?Expires=1745798400&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=GdVdtes1zT8cUV6hzU~cMXgqb2mtSmLGsk7KbNPK4haY0WFXjymIjKMKJnPd5XZTq88RB2tm20NyUunnB6tKk9OqemUFRXhh7gCPBPw~Qq0RVZtY6bswJjN9u6JItOGMLbaqf-nVtjXt~jFI3aXTnl2hHeblyh9Bcg2bGrIuNiJrX~HowulHtO3PXaNP~txWmF~mDYX0ZgTzWHKUIyZlVUAQqx7LivYMf8TD9V73QASHjkNIOkv10RvLlrgDpS8IHHTzAdJDe9MqxEqas-ZLOb3OlMzRdShjzVvbR3xgkdt0ZTF~Lv7-nQrPdceWQs5rQNBKLQm4L9ZsziHaw3XiAQ__";

const Chat: React.FC = () => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<any[]>([]);
  const { chatTheme, userMsg } = useContext(GlobalContext);
  const [loadingMsg, setLoadingMsg] = useState<boolean>(false);
  const [chatIds, setChatIds] = useState<string[]>([]);
  const [disabled, setDisabled] = useState<boolean>(false);

  const scrollViewRef = useRef<ScrollView>(null);

  const { userDetails, userProfile } = useAuthStore();

  const { loChat, setLoChat } = useAblyChat(
    userMsg === null ? null : userMsg?.roomId,
    messages as any[],
    setMessages
  );

  console.log("THE USER MSG::::::", userMsg);

  const fetchMessages = async (roomId: string) => {
    setLoadingMsg(true);
    try {
      const res = await getMessages(roomId);
      console.log("MESSAGES SUCCESS::::::", res);
      if (res) {
        // Do the needful here
        setMessages(res.messages);
      }
      setLoadingMsg(false);
    } catch (err) {
      // console.log("MESSAGES ERROR::::::", err);
      setLoadingMsg(false);
    }
  };

  const sendNewChat = async () => {
    setLoChat(true);
    if (userMsg === null) {
      // setLoChat(false)
      return;
    }
    setMessage("");
    const tempId = Date.now().toString();
    setChatIds((prev) => [...prev, tempId]);
    const newMessage = {
      userId: userProfile.id,
      content: message,
      status: "pending",
      dedupId: tempId,
      // senderId: currentUser.id,
    };
    const chat = {
      roomId: userMsg.roomId,
      content: message,
      dedupId: tempId,
    };

    setMessages((prevMessages) => [...prevMessages, newMessage]);

    try {
      const res = await sendMessage(chat);
      console.log("CHAT SUCCESSFUL MESSAGE::::::", res);
    } catch (err) {
      setMessages((prev: any[]) => {
        return prev.map((item: any) => {
          const itemKey = item.content.split("//")[1];

          if (chatIds.includes(itemKey)) {
            return {
              ...item,
              status: "failed",
            };
          }

          return item;
        });
      });
      console.log("CHAT ERROR::::::", err);
    }
  };

  useEffect(() => {
    if (message.trim().length < 1) {
      setDisabled(true);
    } else {
      setDisabled(false);
    }
  }, [message]);

  useEffect(() => {
    // console.log("MESSAGES IN HOUSE::::::", messages)
    // Scroll to bottom on initial load or when dependencies change
    if (scrollViewRef.current && messages.length > 0) {
      scrollViewRef.current.scrollToEnd({ animated: true });
    }
    // scrollViewRef.current?.scrollToEnd({ animated: true });
  }, [messages]); // Add `messages` if this is chat-liker

  useEffect(() => {
    if (userMsg === null) return;
    fetchMessages(userMsg.roomId);
  }, []);

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          headerStyle: {
            //backgroundColor: "orange" //Colors["light"].background, // change to your desired color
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
                <Image
                  source={{ uri: userMsg?.photoUrl }}
                  style={msgStyles.icon}
                />
                <View style={msgStyles.indicator}>
                  <ThemedText></ThemedText>
                </View>
              </View>
              {userMsg === null ? (
                <View
                  style={{
                    backgroundColor: Colors["light"].neutral100,
                    height: 14,
                    width: 200,
                    borderRadius: 8,
                  }}
                ></View>
              ) : (
                <ThemedText
                  style={msgStyles.title}
                  numberOfLines={2}
                  ellipsizeMode="tail"
                >
                  {userMsg?.firstName}
                </ThemedText>
              )}
            </View>
          ),
          headerTitleAlign: "left",
          headerRight: () => null,
          headerShadowVisible: false,
        }}
      />
      <View style={styles.container}>
        {/* Header */}
        <KeyboardAvoidingView
          style={{ flex: 1, backgroundColor: "#fff" }}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          keyboardVerticalOffset={Platform.OS === "ios" ? 60 : 0} // adjust as needed
        >
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <ScrollView
              ref={scrollViewRef}
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              style={styles.scrollView}
            >
              {/* Conversation Prompt */}
              <ThemedText style={styles.prompt}>Today</ThemedText>

              {loadingMsg ? (
                <ChatScreenLoader />
              ) : userMsg === null || !messages.length ? (
                <View>
                  <ThemedText style={[styles.prompt, { textAlign: "center" }]}>
                    {" "}
                    Send a message to start a conversation
                  </ThemedText>
                </View>
              ) : (
                messages.map((item, idx: number) => (
                  <ChatBubble
                    key={idx}
                    avatar={{ uri: userMsg.photoUrl ? userMsg.photoUrl : uri }}
                    sender={item.userId === userProfile.id ? "me" : "partner"}
                    status={item.status}
                    messageStyle={{ color: chatThemes[chatTheme].bubbleText }}
                    emoji={{ color: chatThemes[chatTheme].emoji }}
                    emojiWrapper={{ borderColor: chatThemes[chatTheme].emoji }}
                    message={item.content.split("//")[0]}
                    onPressEmoji={() => console.log("Emoji clicked")}
                    // bubbleStyle={{ backgroundColor: chatThemes[chatTheme].bubble }}
                  />
                ))
              )}
            </ScrollView>
          </TouchableWithoutFeedback>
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
            {disabled ? (
              <></>
            ) : (
              <TouchableOpacity onPress={sendNewChat} style={styles.sendButton}>
                <Ionicons
                  name="send"
                  size={20}
                  color={chatThemes[chatTheme].sendButton}
                />
                {/* <Codicon name="codicon-save" size={30} color="#000" /> */}
              </TouchableOpacity>
            )}
          </View>
        </KeyboardAvoidingView>

        {/* Nudge Button */}
        {/* {chat?.chats && chat?.chats.length <= 1 && (
          <TouchableOpacity
            style={[
              styles.nudgeButton,
              { backgroundColor: chatThemes[chatTheme].sendButton },
            ]}
          >
            <ThemedText style={[styles.nudgeButtonText, {}]}>
              Nudge your partner to give a response
            </ThemedText>
          </TouchableOpacity>
        )} */}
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
    flex: 1,
    // backgroundColor: "brown"
  },
  container: {
    width: "100%",
    borderTopWidth: 0.5,
    borderTopColor: "#eee",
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
    width: 146,
    height: 146,
    backgroundColor: Colors["light"].neutral50,
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
    borderRadius: 5,

    // backgroundColor:"red"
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
    paddingRight: 0,
    paddingHorizontal: 15,
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 14,
    color: "#000",
  },
  sendButton: {
    // backgroundColor: "yellow",
    borderRadius: 20,
    marginLeft: 10,
    padding: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  sendImage: {
    width: 20,
    height: 20,
  },
});

export default Chat;
