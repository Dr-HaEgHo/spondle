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
import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/ui/Button";
import ScheduleCard from "@/components/tools/chores/ScheduleCard";
import EmptyChore from "@/components/tools/chores/EmptyChore";
import { getChores } from "@/constants/toolService";
import { GlobalContext } from "@/context/context";
import { useToolStore } from "@/store/tools";
import { useAuthStore } from "@/store/auth";
import Loader from "@/components/ui/Loader";
import FullScreenLoader from "@/components/ui/FullScreenLoader";
import { setTheme } from "@/constants/functions";

const image = require("@/assets/icons/calendar-chore.png");
const premium = require("@/assets/icons/basic.png");

const ChoreSchedule: React.FC = () => {
  const scrollViewRef = useRef<ScrollView>(null);
  const [loading, setLoading] = useState<boolean>(true);
  // const [chores, setChores] = useState<any[] | null>(null);
  const { setFolderId } = useContext(GlobalContext);
  const [refreshing, setRefreshing] = useState(false);
  const [reload, setReload] = useState<boolean>(false);

  const { chores, setChores } = useToolStore();
  const { userProfile } = useAuthStore();

  const onRefresh = useCallback(async () => {
    setRefreshing(true);

    try {
      await fetchFolders();
    } catch (error) {
      console.error("Refresh failed:", error);
    } finally {
      setRefreshing(false);
    }
  }, []);
  
  const fetchFirst = useCallback(async () => {
    setLoading(true);

    try {
      await fetchFolders();
    } catch (error) {
      console.error("Refresh failed:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchFolders = async () => {
    try {
      // const res = await getFolders("CHORES");
      let formattedData: any[] | null = null;
      const res = await getChores();
      if (res) {
        // console.log("GET CHORE FOLDERS SUCCESS::::::", res.data.currentWeekChores[0]);
        if (res.data.currentWeekChores.length) {
          formattedData = [
            { title: "This Week", chores: res.data.currentWeekChores },
            { title: "Upcoming", chores: res.data.upcomingChores },
          ];
        }
        setChores(formattedData);
        setLoading(false);
      }
    } catch (err: any) {
      // console.log("GET CHORE FOLDERS ERROR::::::", err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFirst()
    // fetchFolders();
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
                <ThemedText style={{ fontSize: 14, fontWeight: 600, color: "black" }}>
                  Chores Schedule
                </ThemedText>
              </View>
            </TouchableOpacity>
          ),
          // headerRight: () => (
          //   <TouchableOpacity
          //     style={{
          //       marginRight: 24,
          //       width: 30,
          //       height: 30,
          //       backgroundColor: Colors["light"].background,
          //       position: "relative",
          //       borderRadius: 5,
          //       alignItems: "center",
          //       justifyContent: "center",
          //     }}
          //     onPress={() => {
          //       setModalVisible(true);
          //     }}
          //   >
          //     <Feather
          //       name="share"
          //       size={24}
          //       color={
          //         promptDetails === null
          //           ? promptChat?.color
          //           : promptDetails.topic.colour
          //       }
          //     />
          //   </TouchableOpacity>
          // ),
          headerShadowVisible: false,
        }}
      />

      {/* Existing return structure here */}

      <FullScreenLoader visible={loading} theme={setTheme("CHORES").color} />

      { userProfile.plan === "FREE" ? (
        <View style={{
          backgroundColor:Colors['light'].background,
          flex:1,
          width: "100%",
          alignItems: "center",
          justifyContent: "center",
          gap: 8
        }}>
          <Image
            source={premium}
            style={{
              width: 30,
              height: 30,
              resizeMode: "contain",
            }}
          />
          <ThemedText style={{
            fontSize: 12,
            fontWeight: 400,
            width: "60%",
            textAlign: "center",
            lineHeight: 13
          }}>You can only view this page on the premium plan</ThemedText>
        </View>
      ) : chores === null ? (
        <EmptyChore
          actionLabel="Add new chore"
          onActionPress={() => {
            setFolderId(null);
            router.push("/create/new-chore");
          }}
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
                  Chores schedule
                </ThemedText>
                <ThemedText style={styles.headerSubtext}>
                  You’ll see your weekly chores history here.
                </ThemedText>
              </View>
              <Button
                variant="outline"
                title="Create New"
                onPress={() => router.push("/create/new-chore")}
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
                data={chores}
                numColumns={1}
                refreshControl={
                  <RefreshControl
                    refreshing={false}
                    onRefresh={onRefresh}
                  />
                }
                style={{
                  paddingVertical: 24,
                  // backgroundColor:"orange",
                  flex: 1,
                  marginBottom: 10,
                }}
                scrollEnabled={true}
                keyExtractor={(_, idx: number) => idx.toString()}
                contentContainerStyle={styles.flatContainer}
                renderItem={({ item }) => (
                  <ScheduleCard reload={reload} item={item} />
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
    flexDirection: "column",
    justifyContent: "space-between",
    gap: 0,
    marginTop: 0,
    width: "100%",
    // backgroundColor: "brown",
  },
});

export default ChoreSchedule;
