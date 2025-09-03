import { s } from "@/assets/styles/home/home.styles";
import { ThemedText } from "@/components/ThemedText";
import { router, Stack } from "expo-router";
import { useCallback, useContext, useEffect, useState } from "react";
import {
  FlatList,
  StyleSheet,
  TouchableOpacity,
  useColorScheme,
  View,
  ScrollView,
  RefreshControl,
} from "react-native";
import { TaskCard } from "@/components/home/TaskCard";
import { quickActions, tasks } from "@/constants/data";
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
import { DailyPromptCard } from "@/components/home/DailyPromptCard";
import { NoDailyPromptCard } from "@/components/home/NoDailyPrompt";
import Entypo from "@expo/vector-icons/Entypo";
import { getTasks, getTasksByDate } from "@/constants/homeService";
import { NameCard } from "../messages/messages-home";
import { QuickCard } from "@/components/home/QuickCard";
import {
  formatRelativeDate,
  routeBasedOnType,
  setTheme,
} from "@/constants/functions";

const Home = () => {
  const colorScheme = useColorScheme();
  const { loadingProfile } = useContext(GlobalContext);

  const { userProfile, setOpenPremium, setIsReady } = useAuthStore();
  const { setPromptId, dailyPrompt, setDailyPrompt, setPromptDetails } =
    usePromptStore();

  const { upcomingTasks, setUpcomingTasks } = useTaskStore();

  // STATES======================================
  const [loadingPrompt, setLoadingPrompt] = useState<boolean>(false);
  const [loadingTasks, setLoadingTasks] = useState<boolean>(false);
  const [refreshing, setRefreshing] = useState(false);
  const [openPopup, setOpenPopup] = useState(false);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);

    try {
      // call your data fetch function here
      await fetchDailyPrompt(); // or fetchDashboardData()
      await fetchTasks();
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
      // Toast.show({
      //   type: "error",
      //   text1: "Error Loading Daily Prompt",
      // });
      // console.log("DAILY PROMPT SUCCESS:::::::::", err)
      setLoadingPrompt(false);
    }
  };

  const fetchTasks = async () => {
    // setLoadingPrompt(true);
    setLoadingTasks(true);
    const date = new Date();
    console.log("THIS IS DATE SHA", date);
    try {
      // const res = await getTasks();
      const res = await getTasksByDate(date);
      if (res) {
        // console.log("THESE ARE THE TASKS SUCCESS::::::", res.dailyTasks[0].TaskUser[0].user.photoUrl);
        console.log("THESE ARE THE TASKS SUCCESS::::::", res.dailyTasks[0]);
        setUpcomingTasks(res.dailyTasks);
      }
      setLoadingTasks(false);
      // setLoadingPrompt(false);
    } catch (err) {
      console.log("THESE ARE THE TASKS ERROR::::::", err);
      // Toast.show({
      //   type: "error",
      //   text1: "Error Loading tasks",
      // });
      setLoadingTasks(false);
      // setLoadingPrompt(false);
    }
  };

  useEffect(() => {
    // Toast.show({
    //   type: "info",
    //   text2: "please click on the '+' button to get started with spondle",
    //   position: "bottom"
    // })
    fetchDailyPrompt();
    fetchTasks();
    setIsReady(true);
  }, []);

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: false,
          headerShadowVisible: false,
        }}
      />
      {
        // loadingProfile ? (
        //   //  General Loader
        //   <View
        //     style={{
        //       flex: 1,
        //       backgroundColor: Colors["light"].background,
        //       alignItems: "center",
        //       justifyContent: "center",
        //     }}
        //   >
        //     <ThemedText
        //       style={{
        //         color: Colors["light"].borderGray,
        //       }}
        //     >
        //       Loading...
        //     </ThemedText>
        //   </View>
        // ) :
        <View
          style={{
            flex: 1,
          }}
        >
          {/* FLOATING ACTION BUTTON AND FLOATING MENU */}
          <View style={styles.fabWrapper}>
            <TouchableOpacity
              onPress={() => setOpenPopup(!openPopup)}
              style={styles.fab}
            >
              <Entypo name="plus" size={24} color={Colors["light"].primary} />
            </TouchableOpacity>
            <View
              style={{
                width: 200,
                paddingHorizontal: 8,
                backgroundColor: Colors["light"].neutral50,
                borderRadius: 20,
                marginBottom: 20,
                gap: 10,
                overflow: "hidden",
                paddingVertical: openPopup === true ? 6 : 0,
                paddingBottom: openPopup === true ? 12 : 0,
                height: openPopup === true ? "auto" : 0,
              }}
            >
              {quickActions.map((item: any, idx: number) => (
                <QuickCard
                  handlePress={() => {
                    router.push(item.route);
                    setOpenPopup(false);
                  }}
                  id={item.id}
                  key={idx}
                  image={item.icon}
                  role={""}
                  name={item.title}
                />
              ))}
            </View>
          </View>
          <ScrollView
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={() => {
                  fetchDailyPrompt(); // or fetchDashboardData()
                  fetchTasks();
                }}
              />
            }
            style={[
              styles.safeContainer,
              { backgroundColor: colorScheme === "dark" ? "#ffffff" : "#fff" },
            ]}
          >
            <View style={styles.container}>
              <View style={s.headContent}>
                {/* <Text style={s.headerText}>Prompt of the day</Text> */}
                <ThemedText
                  allowFontScaling={false}
                  style={[s.headerText, { marginBottom: 20 }]}
                >
                  Prompt of the day
                </ThemedText>
                {/* <ThemedText style={s.headerText}>Upcoming Tasks</ThemedText> */}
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
                  {loadingTasks ? (
                    <View
                      style={{
                        flexDirection: "row",
                        flexWrap: "wrap",
                        justifyContent: "space-between",
                        width: "100%",
                      }}
                    >
                      {[...Array(4)].map((_, idx: number) => (
                        <TaskCardLoader
                          containerStyle={{
                            marginBottom: 16,
                          }}
                          key={idx}
                        />
                      ))}
                    </View>
                  ) : upcomingTasks === null ? (
                    <EmptyState
                      // actionLabel="Add Task"
                      // onActionPress={() => {
                      //   router.push("/(dashboard)/tools");
                      // }}
                      title="Oops! You have no task available to show"
                      subtitle="you don't have any tasks"
                    />
                  ) : !upcomingTasks.length ? (
                    <EmptyState
                      actionLabel="Add Task"
                      // onActionPress={() => {
                      //   router.push("/(dashboard)/tools");
                      // }}
                      title="Oops! You have no task available to show"
                      subtitle="you don't have any tasks"
                    />
                  ) : (
                    // <FlatList
                    //   showsVerticalScrollIndicator={false}
                    //   data={null}
                    //   numColumns={2}
                    //   // style={{flex:1}}
                    //   columnWrapperStyle={{
                    //     justifyContent: "space-between", // or 'flex-start' with margins
                    //     gap: 12, // optional if supported (RN 0.71+)
                    //     marginBottom: 16,
                    //     flex: 1, // vertical gap
                    //     // backgroundColor: "pink"
                    //   }}
                    //   scrollEnabled={true}
                    //   keyExtractor={(_, idx: number) => idx.toString()}
                    //   contentContainerStyle={styles.flatContainer}
                    //   renderItem={({ item }) => (
                    //     <>
                    //       {loadingTasks ? (
                    //         <TaskCardLoader />
                    //       ) : (
                    //         <TaskCard
                    //           title={item.title}
                    //           tag={item.tag}
                    //           date={item.date}
                    //           tagStyle={{ backgroundColor: item.colors.tag }}
                    //           tagTextStyle={{ color: item.colors.tagText }}
                    //           containerStyle={{
                    //             backgroundColor: item.colors.bg,
                    //           }}
                    //           titleStyle={{ color: item.colors.title }}
                    //           avatars={item.avatars}
                    //         />
                    //       )}
                    //     </>
                    //   )}
                    // />
                    <View
                      style={{
                        flexDirection: "row",
                        flexWrap: "wrap",
                        justifyContent: "space-between",
                      }}
                    >
                      {upcomingTasks?.map((item: any, idx: number) => (
                        // <View>
                        //   {!loadingTasks ? (
                        //     <TaskCardLoader key={idx} />
                        //   ) : (
                        <TaskCard
                          key={idx}
                          title={item.name}
                          tag={item.taskType}
                          date={formatRelativeDate(item.end)}
                          avatars={item.TaskUser}
                          tagStyle={{
                            backgroundColor: setTheme(item.taskType).tagBg,
                          }}
                          tagTextStyle={{
                            color: setTheme(item.taskType).tagColor,
                          }}
                          containerStyle={{
                            backgroundColor: setTheme(item.taskType).bgColor,
                            marginBottom: 16,
                          }}
                          titleStyle={{
                            color: setTheme(item.taskType).color,
                          }}
                          onPress={() => {
                            if (userProfile.plan === "FREE") {
                              setOpenPremium(true);
                            } else {
                              // routeBasedOnType(item.taskType);
                            }
                          }}
                        />
                        //   )}
                        // </View>
                      ))}
                    </View>
                  )}
                </View>
              </View>
            </View>
          </ScrollView>
        </View>
      }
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
    zIndex: 999,
    bottom: 20,
    right: 20,
    flexDirection: "row-reverse",
    alignItems: "flex-end",
    gap: 6,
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
