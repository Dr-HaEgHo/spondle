import { s } from "@/assets/styles/home/home.styles";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { AntDesign } from "@expo/vector-icons";
import { router, Stack } from "expo-router";
import { useContext, useEffect, useState } from "react";
import {
  FlatList,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  useColorScheme,
  View,
} from "react-native";
// import { View } from "react-native-safe-area-context";
import { Icon } from "@iconify/react";
import { TaskCard } from "@/components/home/TaskCard";
import { PromptCard } from "@/components/home/PromptCard";
import {
  healthPrompts,
  parentPrompts,
  partnerPrompts,
  tasks,
} from "@/constants/data";
import { chat, GlobalContext } from "@/context/context";
import { useFindData } from "@/hooks/useFindData";
import { getPrompts } from "@/constants/promptService";

const Prompt = () => {
  const colorScheme = useColorScheme();
  const { setChat, setChatTheme, setTopics, setSeeHeader } =
    useContext(GlobalContext);
  const [idSelector, setSelector] = useState("");
  const [ loading, setLoading ] = useState<boolean>(false);

  const result = useFindData(partnerPrompts, "selector", idSelector);

  const handleChats = (data: any, sel: string) => {
    const result = data.find((item: chat) => item.selector === sel);
    setChat(result);
  };


  const fetchPrompts = async () => {
    setLoading(true);
    try{
      const res = await getPrompts();
      console.log("FETCH PROMPTS SUCCESS:::::", res)
      
      if(res){
        // Do the needful thing to the prompts
      }
      setLoading(false);
    }
    catch(err: any){
      console.log("FETCH PROMPTS ERROR:::::", err)
      setLoading(false);
    }
  }

  useEffect(() => {
    // fetchPrompts()
  }, [])

  return (
    <>
      <Stack.Screen
        options={{
          // headerShown: false,
          headerShadowVisible: false,
          headerLeft: () => (
            <TouchableOpacity
              style={{
                marginLeft: 24,
                position: "relative",
              }}
            >
              <ThemedText>Prompt</ThemedText>
              {/* <Entypo name="chevron-left" size={24} color={chatThemes[chatTheme].icon} /> */}
            </TouchableOpacity>
          ),
        }}
      />

      <ScrollView  showsVerticalScrollIndicator={false} showsHorizontalScrollIndicator={false}
        style={[
          styles.safeContainer,
          { backgroundColor: colorScheme === "dark" ? "#ffffff" : "#fff" , paddingBottom: 30},
        ]}
      >
        <View style={styles.container}>
          <View style={{ flex: 1, gap: 44 }}>
            {/* TOPICS */}
            <View>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <ThemedText style={s.headerText}>Partnered Topics</ThemedText>
                <TouchableOpacity
                  onPress={() => {
                    setTopics(partnerPrompts);
                    setSeeHeader("Partnered Prompt");
                    router.push("/see-prompt/seeall");
                  }}
                >
                  <ThemedText style={styles.seeAll}>See All</ThemedText>
                </TouchableOpacity>
              </View>
              <View
                style={{
                  marginTop: 18,
                  flexDirection: "row",
                  justifyContent: "space-between",
                  gap: 4,
                }}
              >
                {partnerPrompts ?
                  partnerPrompts.map((item, idx: number) => (
                    <PromptCard
                      onPress={() => {
                        router.push("/(chat)/chat");
                        setChatTheme(item.id);
                        handleChats(partnerPrompts, item.selector);
                      }}
                      key={idx}
                      tag={item.tag}
                      question={item.title}
                      tagStyle={{ backgroundColor: item.colors.tagBg }}
                      tagTextStyle={{ color: item.colors.tag }}
                      containerStyle={{
                        width: "48%",
                        display: idx > 1 ? "none" : "flex",
                        aspectRatio: 164 / 140,
                        backgroundColor: item.colors.bg,
                      }}
                      questionStyle={{
                        fontSize: 16,
                        fontWeight: 500,
                        maxWidth: "100%",
                        color: item.colors.title,
                      }}
                      backgroundImage={item.image}
                    />
                  )): (
                    <View>
                      <ThemedText>
                        No Prompts Found
                      </ThemedText>
                    </View>
                  ) }
              </View>
            </View>

            {/* TOPICS */}
            <View>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <ThemedText style={s.headerText}>Parenting Topics</ThemedText>
                <TouchableOpacity
                  onPress={() => {
                    setTopics(parentPrompts);
                    setSeeHeader("Parented Prompt");
                    router.push("/see-prompt/seeall");
                  }}
                >
                  <ThemedText style={styles.seeAll}>See All</ThemedText>
                </TouchableOpacity>
              </View>
              <View
                style={{
                  marginTop: 18,
                  flexDirection: "row",
                  justifyContent: "space-between",
                  gap: 4,
                }}
              >
                {parentPrompts &&
                  parentPrompts.map((item, idx: number) => (
                    <PromptCard
                      onPress={() => {
                        router.push("/(chat)/chat");
                        setChatTheme(item.id);
                        handleChats(parentPrompts, item.selector);
                      }}
                      key={idx}
                      tag={item.tag}
                      question={item.title}
                      tagStyle={{ backgroundColor: item.colors.tagBg }}
                      tagTextStyle={{ color: item.colors.tag }}
                      containerStyle={{
                        width: "48%",
                        display: idx > 1 ? "none" : "flex",
                        aspectRatio: 164 / 140,
                        backgroundColor: item.colors.bg,
                      }}
                      questionStyle={{
                        fontSize: 16,
                        maxWidth: "100%",
                        fontWeight: 500,
                        color: item.colors.title,
                      }}
                      backgroundImage={item.image}
                    />
                  ))}
              </View>
            </View>

            {/* TOPICS */}
            <View>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <ThemedText style={s.headerText}>
                  Health and Wellness Topics
                </ThemedText>
                <TouchableOpacity
                  onPress={() => {
                    setTopics(healthPrompts);
                    setSeeHeader("Health and Wellness Prompt");
                    router.push("/see-prompt/seeall");
                  }}
                >
                  <ThemedText style={styles.seeAll}>See All</ThemedText>
                </TouchableOpacity>
              </View>
              <View
                style={{
                  marginTop: 18,
                  flexDirection: "row",
                  justifyContent: "space-between",
                  gap: 4,
                }}
              >
                {healthPrompts &&
                  healthPrompts.map((item, idx: number) => (
                    <PromptCard
                      onPress={() => {
                        router.push("/(chat)/chat");
                        setChatTheme(item.id);
                        handleChats(healthPrompts, item.selector);
                      }}
                      key={idx}
                      tag={item.tag}
                      question={item.title}
                      tagStyle={{ backgroundColor: item.colors.tagBg }}
                      tagTextStyle={{ color: item.colors.tag }}
                      containerStyle={{
                        display: idx > 1 ? "none" : "flex",
                        width: "48%",
                        aspectRatio: 164 / 140,
                        backgroundColor: item.colors.bg,
                      }}
                      questionStyle={{
                        fontSize: 16,
                        maxWidth: "100%",
                        fontWeight: 500,
                        color: item.colors.title,
                      }}
                      backgroundImage={item.image}
                    />
                  ))}
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </>
  );
};

export default Prompt;

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 26,
    // backgroundColor: "purple"
  },
  container: {
    flex: 1,
    // backgroundColor: "green"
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
    // backgroundColor: "orange",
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
});
