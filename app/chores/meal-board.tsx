import {
  View,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  FlatList,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import { router, Stack } from "expo-router";
import { Colors } from "@/constants/Colors";
import Entypo from "@expo/vector-icons/Entypo";
import { useFonts } from "expo-font";
import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { ThemedText } from "@/components/ThemedText";
import { chores } from "@/constants/data";
import ChoresCard from "@/components/tools/chores/ChoresCard";
import { Button } from "@/components/ui/Button";
import ScheduleCard from "@/components/tools/chores/ScheduleCard";
import EmptyChore from "@/components/tools/chores/EmptyChore";
import { getFolders, getMeals } from "@/constants/toolService";
import { MealPlanTableCard } from "@/components/tools/chores/MealPlanTableCard";
import { GlobalContext } from "@/context/context";
import { useToolStore } from "@/store/tools";
import FullScreenLoader from "@/components/ui/FullScreenLoader";
import { setTheme } from "@/constants/functions";
import Loader from "@/components/ui/Loader";

const image = require("@/assets/icons/meal-planning.png");

const MealBoard: React.FC = () => {
  const scrollViewRef = useRef<ScrollView>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [reload, setReload] = useState<boolean>(false);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const { setFolderId } = useContext(GlobalContext);

  const { meals, setMeals } = useToolStore();

  const handlePress = (item: any) => {
    console.log("BUTTON PRESS WORKING");
    setFolderId(item.id);
    router.push("/create/meal-planning");
  };

  const onRefresh = useCallback(async () => {
    setRefreshing(true);

    try {
      // call your data fetch function here
      await fetchFolders(); // or fetchDashboardData()
      // await fetchTasks();
    } catch (error) {
      console.error("Refresh failed:", error);
    } finally {
      setRefreshing(false);
    }
  }, []);

  const nullIdAndRoute = () => {
    setFolderId(null);
    router.push("/create/new-meal");
  };

  const fetchFolders = async () => {
    setLoading(true);
    try {
      const res = await getFolders("MEAL_BOARD");
      if (res) {
        console.log("GET MEAL_PLAN FOLDERS SUCCESS::::::", res);
        setMeals(res.folders);
      }
      setLoading(false);
    } catch (err: any) {
      console.log("GET MEAL_PLAN FOLDERS ERROR::::::", err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFolders();
    // setMeals(["one", "two", "three", "Foir"]);
  }, []);

  useEffect(() => {
    setReload(true);

    const timeout = setTimeout(() => {
      setReload(false);
    }, 2000);

    return () => clearTimeout(timeout); // cleanup timeout if `chores` changes again
  }, [chores]);

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          headerStyle: {
            backgroundColor: "#EFE2FF", // change to your desired color
          },
          headerTitle: () => null,
          headerLeft: () => (
            <TouchableOpacity
              style={{
                marginLeft: 24,
                position: "relative",
                flexDirection: "row",
                alignItems: "center",
                gap: 46,
              }}
              onPress={() => {
                router.back();
              }}
            >
              <Entypo
                name="chevron-left"
                size={20}
                color={Colors["light"].dashHead}
              />
              <View style={{ paddingLeft: 0 }}>
                <ThemedText
                  style={{ fontSize: 14, fontWeight: 600, color: "black" }}
                >
                  Meal planning board
                </ThemedText>
              </View>
            </TouchableOpacity>
          ),
          headerShadowVisible: false,
        }}
      />

      {/* Existing return structure here */}
      <FullScreenLoader visible={loading} theme={setTheme("CHORES").color} />
      {loading ? (
        <ActivityIndicator />
      ) : meals === null || meals === undefined || !meals.length ? (
        <EmptyChore
          title="No meal plans available yet"
          actionLabel="Add new Meal"
          onActionPress={() => nullIdAndRoute()}
        />
      ) : (
        <View style={styles.container}>
          {/* Header */}
          <View style={[styles.header]}>
            <View style={styles.imageView}>
              <Image
                source={image}
                style={styles.image}
                // resizeMode="contain"
              />
            </View>
          </View>

          <View style={styles.contain}>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <View>
                <ThemedText style={styles.headerText}>
                  {" "}
                  Meal Planning Board
                </ThemedText>
                <ThemedText style={styles.headerSubtext}>
                  You’ll see all your meal plans here
                </ThemedText>
              </View>
              <Button
                variant="outline"
                title="Add New"
                onPress={() => nullIdAndRoute()}
                textStyle={{
                  fontSize: 10,
                  color: "#000",
                  fontWeight: 400,
                }}
                buttonStyle={{
                  paddingVertical: 10,
                  paddingHorizontal: 24,
                  backgroundColor: Colors["light"].borderCheck,
                  borderColor: Colors["light"].bgCheck,
                }}
              />
            </View>

            <View style={styles.container}>
              {refreshing && <Loader theme={setTheme("CHORES").color} />}
              <FlatList
                showsVerticalScrollIndicator={false}
                data={meals}
                numColumns={2}
                columnWrapperStyle={{
                  justifyContent: "space-between",
                }}
                style={{
                  paddingVertical: 24,
                  // backgroundColor: "orange",
                  flex: 1,
                  marginBottom: 10,
                }}
                refreshControl={
                  <RefreshControl onRefresh={onRefresh} refreshing={false} />
                }
                scrollEnabled={true}
                keyExtractor={(_, idx: number) => idx.toString()}
                contentContainerStyle={styles.flatContainer}
                renderItem={({ item }: { item: any }) => (
                  <MealPlanTableCard
                    data={item}
                    onPress={() => handlePress(item)}
                  />
                )}
              />
            </View>
          </View>
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    // flexGrow: 1,
    flex: 1,
    backgroundColor: Colors["light"].background,
  },
  contain: {
    paddingHorizontal: 24,
    flex: 1,
  },
  header: {
    paddingHorizontal: 24,
    marginBottom: 33,
    backgroundColor: "#EFE2FF",
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    height: 60,
  },
  headerText: {
    color: Colors["light"].neutral700,
    fontSize: 12,
    fontWeight: 700,
    lineHeight: 12,
    marginBottom: 5,
    marginTop: 4,
  },
  headerSubtext: {
    color: Colors["light"].neutral700,
    lineHeight: 12,
    fontSize: 10,
    fontWeight: 400,
  },
  imageView: {
    right: 0,
    width: 66,
    height: 66,
    borderRadius: 999,
    backgroundColor: "#8959C6",
    overflow: "hidden",
    padding: 12,
    bottom: -24,
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
    // backgroundColor:"orange"
  },
  flatContainer: {
    justifyContent: "space-between",
    gap: 12,
    // backgroundColor:"orange",
  },
});

export default MealBoard;
