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
import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { ThemedText } from "@/components/ThemedText";
import { chores } from "@/constants/data";
import { Button } from "@/components/ui/Button";
import EmptyChore from "@/components/tools/chores/EmptyChore";
import ShoppingCard from "@/components/tools/chores/ShoppingCard";
import EmptyShoppingList from "@/components/tools/chores/EmptyShoppingList";
import { Entypo, FontAwesome6 } from "@expo/vector-icons";
import { useToolStore } from "@/store/tools";
import { getFolders, getShoppingList } from "@/constants/toolService";
import { GlobalContext } from "@/context/context";
import FullScreenLoader from "@/components/ui/FullScreenLoader";
import { setTheme } from "@/constants/functions";
import Loader from "@/components/ui/Loader";

const image = require("@/assets/icons/shopping-list.png");

const ShoppingList: React.FC = () => {
  const scrollViewRef = useRef<ScrollView>(null);
  const { setFolderId } = useContext(GlobalContext);

  const [loading, setLoading] = useState<boolean>(false);
  const [refreshing, setRefreshing] = useState(false);
  const [reload, setReload] = useState<boolean>(false);

  const { shoppingList, setShoppingList } = useToolStore();

  const handleFetchData = async () => {
    const payload = {};
    try {
      const res = await getShoppingList();
      if (res) {
        console.log("SHOPPING_LIST_SUCCESS::::::", res.data.shoppingLists[0]);
        setShoppingList(res.data.shoppingLists);
      }
    } catch (err: any) {}
  };

  const onRefresh = useCallback(async () => {
    setRefreshing(true);

    try {
      // call your data fetch function here
      await handleFetchData(); // or fetchDashboardData()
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
      await handleFetchData(); // or fetchDashboardData()
      // await fetchTasks();
    } catch (error) {
      console.error("Refresh failed:", error);
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    fetchFirst();
    // handleFetchData();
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
                  Shopping List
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
      ) : shoppingList === null || !shoppingList.length ? (
        <EmptyShoppingList
          containerStyles={{
            padding: 24,
            paddingTop: 33,
          }}
        >
          <Button
            title="Create a shopping list"
            onPress={() => {
              setFolderId(null);
              router.push("/create/create-shopping-list");
            }}
            variant="primary"
            buttonStyle={{
              width: "100%",
              backgroundColor: Colors["light"].neutral50,
              borderColor: Colors["light"].border50,
              paddingVertical: 18,
              paddingHorizontal: 10,
              borderRadius: 16,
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
        </EmptyShoppingList>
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
                  Shopping List
                </ThemedText>
                <ThemedText style={styles.headerSubtext}>
                  You’ll see your shopping list history here
                </ThemedText>
              </View>
              <Button
                variant="outline"
                title="Create New"
                textStyle={{
                  fontSize: 10,
                  color: "#000",
                  fontWeight: 400,
                }}
                onPress={() => router.push("/create/create-shopping-list")}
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
                data={shoppingList}
                numColumns={1}
                style={{
                  paddingVertical: 24,
                  // backgroundColor:"orange",
                  flex: 1,
                  marginBottom: 10,
                }}
                refreshControl={
                  <RefreshControl
                    refreshing={false}
                    onRefresh={onRefresh}
                  />
                }
                scrollEnabled={true}
                keyExtractor={(_, idx: number) => idx.toString()}
                contentContainerStyle={styles.flatContainer}
                renderItem={({ item }) => (
                  <ShoppingCard reload={reload} item={item} />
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
    padding: 15,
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

export default ShoppingList;
