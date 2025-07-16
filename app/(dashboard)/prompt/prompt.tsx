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
import { getTopics } from "@/constants/promptService";
import { Topics } from "@/components/prompt/Topics";
import Toast from "react-native-toast-message";
import { usePromptStore } from "@/store/prompts";
import { TopicsLoader } from "@/components/prompt/TopicsLoader";

const Prompt = () => {
  const colorScheme = useColorScheme();
  const { setChat, setChatTheme, setSeeHeader } = useContext(GlobalContext);
  // const [idSelector, setSelector] = useState("");
  const [loading, setLoading] = useState<boolean>(false);
  const { setTopics, topics, setPromptId } = usePromptStore();

  // const result = useFindData(partnerPrompts, "selector", idSelector);

  const handleChats = (data: any, sel: string) => {
    const result = data.find((item: chat) => item.selector === sel);
    setChat(result);
  };

  const handlePromptId = (id: string) => {
    if (!id) {
      return;
    }
    setPromptId(id);
  };

  const fetchTopics = async () => {
    setLoading(true);
    try {
      const res = await getTopics();
      // console.log("FETCH TOPICS SUCCESS:::::", res.topics);

      if (res) {
        // Do the needful thing to the prompts
        setTopics(res.topics);
      }
      setLoading(false);
    } catch (err: any) {
      // console.log("FETCH TOPICS ERROR:::::", err);
      // Toast.show({
      //   type: "error",
      //   text1: "Error Fetching Topics",
      // });
      setLoading(false);
    }
  };

  useEffect(() => {
    // fetchTopics();
  }, []);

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

      <ScrollView
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        style={[
          styles.safeContainer,
          {
            backgroundColor: colorScheme === "dark" ? "#ffffff" : "#fff",
            paddingBottom: 30,
          },
        ]}
      >
        <View style={styles.container}>
          <View style={{ flex: 1, gap: 44 }}>
            {loading === true ? (
              <TopicsLoader />
            ) : topics === null ? (
              <View style={{
                flex: 1,
                justifyContent: "center",
                alignItems : "center"
              }}>
                <ThemedText>Oops!, No Topics Found</ThemedText>
              </View>
            ) : (
              // TOPICS
              topics.map((item: any, idx: number) => (
                <Topics 
                  key={idx}
                  title={item.name}
                  bgColor={item.bgColour}
                  identifier={item.id}
                  color={item.colour}
                  headerText="Partnered Topics"
                  prompts={partnerPrompts}
                  image={item.imgUrl}
                  onPromptPress={(item: any) => {
                    
                    // setChatTheme(item.id);
                    // handleChats(partnerPrompts, item.selector);
                  }}
                />
              ))
            )}

            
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
