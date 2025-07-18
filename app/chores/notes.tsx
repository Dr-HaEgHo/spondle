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
import { FontAwesome6 } from "@expo/vector-icons";
import NotesCard from "@/components/tools/chores/NotesCard";
import { addNote, getFolders } from "@/constants/toolService";
import { GlobalContext } from "@/context/context";
import { formatMonth, groupByDate, setTheme } from "@/constants/functions";
import { useToolStore } from "@/store/tools";
import FullScreenLoader from "@/components/ui/FullScreenLoader";
import Loader from "@/components/ui/Loader";

const image = require("@/assets/icons/home-stock.png");

const HomeStock: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [addLoading, setAddLoading] = useState<boolean>(false);
  const [reload, setReload] = useState<boolean>(false);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  const { notes, setNotes } = useToolStore();
  const { folderId, setFolderId } = useContext(GlobalContext);

  const group = () => {
    if (notes === null) return;
    console.log("DATE GROUPING ::::::", groupByDate(notes));
  };

  const onRefresh = useCallback(async () => {
    setRefreshing(true);

    try {
      // call your data fetch function here
      await fetchNotes(); // or fetchDashboardData()
      // await fetchTasks();
    } catch (error) {
      console.error("Refresh failed:", error);
    } finally {
      setRefreshing(false);
    }
  }, []);

  const fetchFirst = useCallback(async () => {
    setLoading(true);

    try {
      // call your data fetch function here
      await fetchNotes(); // or fetchDashboardData()
      // await fetchTasks();
    } catch (error) {
      console.error("Refresh failed:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const createNote = async () => {
    setFolderId(null);
    console.log("THEY HAVE ADDED NEW");
    const payload = {
      title: "Notes",
      body: " ",
    };
    try {
      const res = await addNote(payload);
      if (res) {
        console.log("ADD NOTE SUCCESS::::::", res.data.folderId);
        setFolderId(res.data.folderId);
        router.push("/create/write-note");
      }
    } catch (err: any) {
      console.log("ADD NOTE ERROR::::::", err);
    }
  };

  const fetchNotes = async () => {
    try {
      const res = await getFolders("NOTES");
      if (res) {
        console.log("FETCH NOTES SUCCESS::::::", res);
        setNotes(res.folders);
      }
    } catch (err: any) {
      console.log("FETCH ERROR SUCCESS::::::", err);
    }
  };

  useEffect(() => {
    setFolderId(null);
    fetchFirst();
    // fetchNotes();
  }, []);

  useEffect(() => {
    setReload(true);

    const timeout = setTimeout(() => {
      setReload(false);
    }, 2000);

    return () => clearTimeout(timeout); // cleanup timeout if `chores` changes again
  }, [notes]);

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
                  Notes
                </ThemedText>
              </View>
            </TouchableOpacity>
          ),
          headerShadowVisible: false,
        }}
      />

      <FullScreenLoader visible={loading} theme={setTheme("CHORES").color} />

      {/* Existing return structure here */}
      {loading ? (
        <ActivityIndicator />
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
                // backgroundColor: "red",
              }}
            >
              <View>
                <ThemedText style={styles.headerText}> Notes</ThemedText>
                <ThemedText style={styles.headerSubtext}>
                  You'll find notes history here
                </ThemedText>
              </View>
              <Button
                variant="outline"
                title="Add New"
                onPress={() => createNote()}
                loading={addLoading}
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

              {/* { notes !== null && (<Button
                variant="outline"
                title="Add New Group"
                onPress={() => group()}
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
              />)} */}
            </View>

            {notes === null || !notes.length ? (
              <Button
                title="Add a note"
                onPress={createNote}
                variant="primary"
                buttonStyle={{
                  width: "100%",
                  backgroundColor: Colors["light"].neutral50,
                  borderColor: Colors["light"].border50,
                  paddingVertical: 18,
                  paddingHorizontal: 10,
                  borderRadius: 16,
                  marginTop: 14,
                  justifyContent: "flex-start",
                }}
                textStyle={{
                  color: Colors["light"].neutral600,
                  fontWeight: 500,
                  fontSize: 12,
                }}
                iconFront={
                  <FontAwesome6
                    name="add"
                    size={14}
                    color={Colors["light"].neutral700}
                  />
                }
              />
            ) : (
              <View style={styles.container}>
                {refreshing && <Loader theme={setTheme("CHORES").color} />}
                <FlatList
                  showsVerticalScrollIndicator={false}
                  data={notes}
                  numColumns={1}
                  style={{
                    paddingVertical: 24,
                    // backgroundColor:"orange",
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
                    <NotesCard
                      title={formatMonth(new Date(item.createdAt))}
                      item={item}
                      // onPress={() => selectNote(item.id)}
                      description="This is it oh"
                      data={[]}
                      reload={reload}
                    />
                  )}
                />
              </View>
            )}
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
  dashCount: {
    paddingTop: 24,
    flexDirection: "row",
    gap: 20,
  },
  dashCountView: {
    borderColor: Colors["light"].purpleLight5,
    backgroundColor: Colors["light"].purpleLight3,
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 15,
    gap: 4,
    alignItems: "center",
    justifyContent: "space-between",
    flex: 1,
  },
  dashCountNum: {
    fontSize: 28,
    fontWeight: 400,
    color: Colors["light"].purple,
  },
  dashCountLabel: {
    fontSize: 12,
    fontWeight: 400,
    color: Colors["light"].purple,
  },
});

export default HomeStock;
