import { s } from "@/assets/styles/home/home.styles";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { AntDesign } from "@expo/vector-icons";
import { router, Stack } from "expo-router";
import { useCallback, useContext, useEffect, useState } from "react";
import {
  FlatList,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  useColorScheme,
  View,
  ScrollView,
  RefreshControl,
} from "react-native";
// import { View } from "react-native-safe-area-context";
import { Icon } from "@iconify/react";
import { TaskCard } from "@/components/home/TaskCard";
import { PromptCard } from "@/components/home/PromptCard";
import { chats, tasks } from "@/constants/data";
import { GlobalContext } from "@/context/context";
import { useAuthStore } from "@/store/auth";
import { PromptCardLoader } from "@/components/home/PromptCardLoader";
import { Colors } from "@/constants/Colors";
import { TaskCardLoader } from "@/components/home/TaskCardLoader";
import Toast from "react-native-toast-message";
import { usePromptStore } from "@/store/prompts";
import { getDailyPrompt } from "@/constants/promptService";
import EmptyState from "@/components/ui/EmptyState";
import { useTaskStore } from "@/store/tasks";
import { getUserTasks } from "@/constants/taskService";
import { DailyPromptCard } from "@/components/home/DailyPromptCard";
import { NoDailyPromptCard } from "@/components/home/NoDailyPrompt";
import Entypo from "@expo/vector-icons/Entypo";
import { getTasks } from "@/constants/homeService";

const Home = () => {
  const colorScheme = useColorScheme();
  const {
    setChat,
    setChatTheme,
    setTopics,
    setSeeHeader,
    loadingProfile,
    setLoadingProfile,
    setPromptChat,
  } = useContext(GlobalContext);

  const { userProfile } = useAuthStore();
  const { setPromptId, dailyPrompt, setDailyPrompt, setPromptDetails } =
    usePromptStore();

  const { upcomingTasks, setUpcomingTasks } = useTaskStore();

  // STATES======================================
  const [loadingPrompt, setLoadingPrompt] = useState<boolean>(false);
  const [loadingTasks, setLaodingTasks] = useState<boolean>(false);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);

    try {
      // call your data fetch function here
      await fetchDailyPrompt(); // or fetchDashboardData()
      // await fetchTasks();
    } catch (error) {
      console.error("Refresh failed:", error);
    } finally {
      setRefreshing(false);
    }
  }, []);

  const handlePromptId = (id: string) => {
    if (!id) {
      return;
    }
    setPromptId(id);
  };

  // const handlePrompt = (dailyPrompt: any) => {
  //   setPromptChat({
  //     id: dailyPrompt.id,
  //     selector: dailyPrompt.id,
  //     question: dailyPrompt.question,
  //     tag: dailyPrompt.topic.name.charAt(0).toUpperCase() + dailyPrompt.topic.name.slice(1).toLowerCase(),
  //     image: dailyPrompt.topic.imgUrl,
  //     bgColor: dailyPrompt.topic.bgColour,
  //     color: dailyPrompt.topic.colour,
  //     icon: dailyPrompt.id,
  //   });
  // };

  const fetchDailyPrompt = async () => {
    setLoadingPrompt(true);
    try {
      const res = await getDailyPrompt();
      // console.log("DAILY PROMPT SUCCESS:::::::::", res)
      if (res) {
        setDailyPrompt(res.prompt);
      }
      setLoadingPrompt(false);
    } catch (err) {
      Toast.show({
        type: "error",
        text1: "Error Loading Daily Prompt",
      });
      // console.log("DAILY PROMPT SUCCESS:::::::::", err)
      setLoadingPrompt(false);
    }
  };

  const fetchTasks = async () => {
    setLoadingPrompt(true);
    try {
      const res = await getTasks();
      if (res) {
        console.log("THESE ARE THE TASKS SUCCESS::::::", res)
        // setUpcomingTasks(res.tasks);
      }
      setLoadingPrompt(false);
    } catch (err) {
      Toast.show({ 
        type: "error",
        text1: "Error Loading tasks",
      });
      setLoadingPrompt(false);
    }
  };

  useEffect(() => {
    fetchDailyPrompt();
    fetchTasks();
  }, []);

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: false,
          headerShadowVisible: false,
        }}
      />
      {loadingProfile ? (
        //  General Loader
        <View
          style={{
            flex: 1,
            backgroundColor: Colors["light"].background,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ThemedText
            style={{
              color: Colors["light"].borderGray,
            }}
          >
            Loading...
          </ThemedText>
        </View>
      ) : (
        <View style={{
          flex: 1,
        }}>
           {/* FLOATING ACTION BUTTON AND FLOATING MENU */}
           <View style={styles.fabWrapper}>
              <TouchableOpacity style={styles.fab}>
                <Entypo name="plus" size={24} color={Colors["light"].primary} />
              </TouchableOpacity>
            </View>
          <ScrollView
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            style={[
              styles.safeContainer,
              { backgroundColor: colorScheme === "dark" ? "#ffffff" : "#fff" },
            ]}
          >
           

            <View style={styles.container}>
              <View style={s.headContent}>
                <ThemedText style={s.headerText}>Prompt of the day</ThemedText>
                {loadingPrompt ? (
                  <PromptCardLoader />
                ) : dailyPrompt === null ? (
                  <NoDailyPromptCard
                    tag="Couldn't load daily prompt"
                    error="Oops! an error Occured"
                  />
                ) : (
                  <DailyPromptCard
                    onPress={() => {
                      setPromptDetails(dailyPrompt);
                      handlePromptId(dailyPrompt.id);
                      router.push("/(chat)/chat");
                    }}
                    backgroundImage={dailyPrompt.topic.imgUrl}
                    backgroundColor={dailyPrompt.topic.bgColour}
                    question={dailyPrompt.question}
                    questionStyle={{
                      color: dailyPrompt.topic.colour,
                    }}
                    tag={
                      dailyPrompt.topic.name.charAt(0).toUpperCase() +
                      dailyPrompt.topic.name.slice(1).toLowerCase()
                    }
                    tagStyle={{
                      backgroundColor: dailyPrompt.topic.colour,
                    }}
                    // backgroundImage={require("@/assets/images/logo-hifi.png")} // Add your icon or use any local/remote image
                  />
                )}
              </View>

              <View style={s.flatContent}>
                <ThemedText style={s.headerText}>Upcoming Tasks</ThemedText>
                <ThemedText style={s.subText}>
                  Quick overview of important upcoming tasks
                </ThemedText>
                <View style={{ flex: 1, marginTop: 24 }}>
                  {upcomingTasks === null ? (
                    <EmptyState
                      actionLabel="Add Task"
                      // onActionPress={() => {
                      //   router.push("/(dashboard)/tools");
                      // }}
                      title="Oops! You have no task available to show"
                      subtitle="you don't have any tasks"
                    />
                  ) : (
                    <FlatList
                      showsVerticalScrollIndicator={false}
                      data={tasks}
                      numColumns={2}
                      // style={{flex:1}}
                      columnWrapperStyle={{
                        justifyContent: "space-between", // or 'flex-start' with margins
                        gap: 12, // optional if supported (RN 0.71+)
                        marginBottom: 16,
                        flex: 1, // vertical gap
                        // backgroundColor: "pink"
                      }}
                      scrollEnabled={true}
                      keyExtractor={(_, idx: number) => idx.toString()}
                      contentContainerStyle={styles.flatContainer}
                      renderItem={({ item }) => (
                        <>
                          {loadingTasks ? (
                            <TaskCardLoader />
                          ) : (
                            <TaskCard
                              title={item.title}
                              tag={item.tag}
                              date={item.date}
                              tagStyle={{ backgroundColor: item.colors.tag }}
                              tagTextStyle={{ color: item.colors.tagText }}
                              containerStyle={{
                                backgroundColor: item.colors.bg,
                              }}
                              titleStyle={{ color: item.colors.title }}
                              avatars={item.avatars}
                            />
                          )}
                        </>
                      )}
                    />
                  )}
                </View>
              </View>
            </View>
          </ScrollView>
        </View>
      )}
    </>
  );
};

export default Home;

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
