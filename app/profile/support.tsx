import { router, Stack } from "expo-router";
import { useContext, useEffect, useState } from "react";
import {
  Image,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import { familyMembers, partnerPrompts, userProfiles } from "@/constants/data";
import { chat, GlobalContext } from "@/context/context";
import { useFindData } from "@/hooks/useFindData";
import { chatThemes, Colors } from "@/constants/Colors";
import { LinearGradient } from "expo-linear-gradient";
import AntDesign from "@expo/vector-icons/AntDesign";
import Entypo from "@expo/vector-icons/Entypo";
import { Ionicons } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { useGoBack } from "@/hooks/useGoBack";

const Support = () => {
  const colorScheme = useColorScheme();
  const { setChat, setChatTheme, setTopics, seeHeader } =
    useContext(GlobalContext);
    const { goBack } = useGoBack();

  const [idSelector, setSelector] = useState("");
  const [message, setMessage] = useState("");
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
          headerShown: false,
          headerLeft: () => null,
          headerShadowVisible: true,
          headerTitle: () => null,
        }}
      />

      <LinearGradient
        colors={[Colors["light"].primary, Colors["light"].primary, "#fff"]}
        locations={[0, 0.5, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 0.5 }}
        style={styles.safeContainer}
      >
        <View style={styles.head}>
          <Image
            source={require("@/assets/icons/parentcoBlock.png")}
            style={{
              width: 30,
              height: 30,
              resizeMode: "contain",
            }}
          />

          <TouchableOpacity onPress={() => goBack(2)}>
            <AntDesign name="close" size={26} color="#fff" />
          </TouchableOpacity>
        </View>

        <ThemedText style={styles.text}>Hello! 🖐️</ThemedText>
        <ThemedText style={styles.subtext}>How can we help you today?</ThemedText>

        <View style={styles.container}>
          <TouchableOpacity style={styles.eachLink}>
            <ThemedText style={{
              fontSize: 12
            }}>Messages</ThemedText>
            <Image
              source={require("@/assets/icons/message.png")}
              style={{
                width: 18,
                height: 18,
                resizeMode: "contain",
              }}
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.eachLink}>
            <ThemedText style={{
              fontSize: 12
            }}>Help</ThemedText>
            <Image
              source={require("@/assets/icons/help.png")}
              style={{
                width: 18,
                height: 18,
                resizeMode: "contain",
              }}
            />
          </TouchableOpacity>
        </View>

        <View style={[styles.container, { marginTop: 16 }]}>
          <View style={[styles.inputContainer]}>
            <TextInput
              style={styles.input}
              allowFontScaling={false}
              placeholder="Type Response"
              value={message}
              onChangeText={setMessage}
            />
            <TouchableOpacity>
              <Image
                source={require("@/assets/icons/search.png")}
                style={{
                  width: 18,
                  height: 18,
                  resizeMode: "contain",
                }}
              />
            </TouchableOpacity>
          </View>

          {[1, 2, 3, 4].map((_, idx) => (
            <TouchableOpacity key={idx} style={[styles.eachLink, {paddingVertical: 6}]}>
              <ThemedText style={styles.question}>How do I find prompts?</ThemedText>
              <Entypo
                name="chevron-right"
                size={18}
                color={Colors["light"].profileTitle}
              />
            </TouchableOpacity>
          ))}


        </View>

        <View
          style={[
            styles.inputContainer2,
            {
              backgroundColor: chatThemes[0].inputBg,
              borderColor: chatThemes[0].inputBorder,
            },
          ]}
        >
          <TextInput
            style={styles.input}
            placeholder="Type Response"
            value={message}
            allowFontScaling={false}
            onChangeText={setMessage}
          />
          <TouchableOpacity style={styles.sendButton}>
            {/* <Image
              source={require("@/assets/icons/send.png")}
              style={styles.sendImage}
            /> */}
            <Ionicons
              name="send"
              size={18}
              color={chatThemes[4].sendButton}
            />
            {/* <Codicon name="codicon-save" size={30} color="#000" /> */}
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </>
  );
};

export default Support;

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 80,
    gap: 4,

    // backgroundColor: "purple"
  },
  container: {
    borderColor: Colors["light"].profileBorder,
    backgroundColor: Colors["light"].profileBg,
    borderWidth: 1,
    paddingVertical: 9,
    marginTop: 40,
    paddingHorizontal: 11,
    borderRadius: 10,
    overflow: "hidden",
    gap: 9,
  },
  head: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 46,
  },
  eachLink: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    justifyContent: "space-between",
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
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderColor: "#ccc",
    borderRadius: 10,
    backgroundColor: Colors["light"].searchBg,
    paddingHorizontal: 8,
    paddingVertical: 6,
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
    fontWeight: "500",
    fontSize: 32,
    lineHeight: 32,
    color: Colors["light"].background,
  },
  subtext: {
    fontWeight: "400",
    fontSize: 18,
    color: Colors["light"].background,
  },
  label: {
    marginTop: 8,
    color: "#333",
    fontSize: 14,
    lineHeight: 14,
    backgroundColor: "orange",
    fontWeight: "600",
  },
  buttons: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: Colors["light"].background,
    paddingTop: 14,
    paddingBottom: 10,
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
  input: {
    flex: 1,
    paddingVertical: 10,
    lineHeight: 15,
    fontSize: 12,
    color: Colors["light"].profileTitle,
  },
  inputContainer2: {
    flexDirection: "row",
    alignItems: "center",
    borderColor: Colors["light"].profileBorder,
    borderWidth: 1,
    marginTop: 16,
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 6
  },
  question: {
    color: Colors["light"].profileTitle,
    fontSize: 12,
    fontWeight: 400,
  },
  sendButton: {
    backgroundColor: "#fff",
    borderRadius: 20,
    marginLeft: 10,
  },
});
