import { ThemedText } from "@/components/ThemedText";
import { Entypo } from "@expo/vector-icons";
import { router, Stack } from "expo-router";
import { useContext, useEffect, useState } from "react";
import {
  FlatList,
  StyleSheet,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
// import { View } from "react-native-safe-area-context";
import { PromptCard } from "@/components/home/PromptCard";
import {
  partnerPrompts,
} from "@/constants/data";
import { GlobalContext } from "@/context/context";
import { useFindData } from "@/hooks/useFindData";
import { usePromptStore } from "@/store/prompts";
import { getPrompts } from "@/constants/promptService";
import { TaskCardLoader } from "@/components/home/TaskCardLoader";

const Prompt = () => {
  const colorScheme = useColorScheme();
  const { setChat, setChatTheme, seeHeader } = useContext(GlobalContext);
  const [idSelector, setSelector] = useState("");

  const { prompts, setPrompts, promptId, setPromptId, topicId, setPromptDetails } =
    usePromptStore();
  const result = useFindData(partnerPrompts, "selector", idSelector);
  const [loading, setLoading] = useState<boolean>(false);

  const handlePromptId = (id: string) => {
    if (!id) {
      return;
    }
    setPromptId(id);
  };

  const fetchPrompts = async () => {
    setLoading(true);
    try {
      const res = await getPrompts(topicId);
      // console.log("FETCH PROMPTS SUCCESS:::::", res.prompts);
      
      if (res) {
        // Do the needful thing to the prompts
        setPrompts(res.prompts);
      }
      setLoading(false);
    } catch (err: any) {
      // console.log("FETCH PROMPTS ERROR:::::", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrompts();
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
              
              onPress={() => {
                setPrompts([])
                router.back()}}
            >
              <Entypo name="chevron-left" size={24} color="#000" />
            </TouchableOpacity>
          ),
          headerShadowVisible: true,
          headerTitle: () => (
            <ThemedText style={{fontSize: 14, fontWeight: 600, color: "black"}}>{seeHeader}</ThemedText>
          ),
          headerTitleAlign: "left",
        }}
      />

      <View
        style={[ 
          styles.safeContainer,
          { backgroundColor: colorScheme === "dark" ? "#ffffff" : "#fff" },
        ]}
      >
        {loading === true ? (
          [1, 2, 3, 4].map((item) => (
            <View
              key={item}
            style={{
              flexDirection: "row",
              justifyContent:"space-between",
              marginBottom: 4
            }}>
              <TaskCardLoader />
              <TaskCardLoader />
            </View>
          ))
        ) : prompts === null ? (
          <View
            style={{
              flex: 1,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <ThemedText>Oops!, No Topics Found</ThemedText>
          </View>
        ) : (
          <FlatList
            showsVerticalScrollIndicator={false}
            data={prompts}
            numColumns={2}
            // style={{flex:1}}
            columnWrapperStyle={{
              justifyContent: "space-between", // or 'flex-start' with margins
              gap: 12, // optional if supported (RN 0.71+)
              marginBottom: 16,
              marginTop: 13,
              flex: 1, // vertical gap
              // backgroundColor: "pink"
            }}
            // onRefresh={() => {fetchPrompts()}}
            scrollEnabled={true}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.flatContainer}
            renderItem={({ item }) => (
              <PromptCard
                onPress={() => {
                  setPromptDetails(item)
                  handlePromptId(item.id);
                  router.push("/(chat)/chat");
                  // setChatTheme(item.id);
                  // handleChats(topics, item.selector);
                }}
                tag={item.tag}
                question={item.question}
                tagStyle={{ backgroundColor: item.topic.colour }}
                tagTextStyle={{ color: "white" }}
                containerStyle={{
                  width: "48%",
                  flexWrap: "wrap",
                  // display: idx > 1 ? "none" : "flex",
                  aspectRatio: 164 / 140,
                  backgroundColor: item.topic.bgColour,
                }}
                questionStyle={{
                  fontSize: 16,
                  fontWeight: 500,
                  maxWidth: "100%",
                  color: item.topic.colour,
                }}
                backgroundImage={item.topic.imgUrl}
              />
            )}
          />
        )}
      </View>
    </>
  );
};

export default Prompt;

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 0,
    // backgroundColor: "purple"
  },
  container: {
    flex: 1,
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
});
