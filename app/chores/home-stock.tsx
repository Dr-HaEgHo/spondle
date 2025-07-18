import {
  View,
  TouchableOpacity,
  StyleSheet,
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
import { chores, stockCount } from "@/constants/data";
import { Button } from "@/components/ui/Button";
import { FontAwesome6 } from "@expo/vector-icons";
import StockCard from "@/components/tools/chores/StockCard";
import { getFolders, getStock } from "@/constants/toolService";
import { GlobalContext } from "@/context/context";
import { formatMonth, setTheme } from "@/constants/functions";
import { useToolStore } from "@/store/tools";
import FullScreenLoader from "@/components/ui/FullScreenLoader";
import Loader from "@/components/ui/Loader";

const image = require("@/assets/icons/meal-planning.png");

const HomeStock: React.FC = () => {
  const { setFolderId } = useContext(GlobalContext);

  const [loading, setLoading] = useState<boolean>(false);
  const [refreshing, setRefreshing] = useState(false);
  const [reload, setReload] = useState<boolean>(false);
  const { stock, setStock, count, setCount } = useToolStore();

  const onRefresh = useCallback(async () => {
    setRefreshing(true);

    try {
      // call your data fetch function here
      await fetchStocks(); // or fetchDashboardData()
      await fetchFolders(); // or fetchDashboardData()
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
      await fetchStocks(); // or fetchDashboardData()
      await fetchFolders(); // or fetchDashboardData()
      // await fetchTasks();
    } catch (error) {
      console.error("Fetch failed:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchStocks = async () => {
    try {
      const res = await getStock();
      if (res) {
        console.log("GET HOME STOCK FOLDERS SUCCESS::::::", res);
        const stockArray = [
          { label: "Total Stock", point: "/stocks", count: res.total },
          { label: "Low Stock", point: "/stocks/low", count: res.lowStock },
          {
            label: "Out of Stock",
            point: "/stocks/out",
            count: res.outOfStock,
          },
        ];
        setCount(stockArray);
      }
      fetchFolders();
    } catch (err: any) {
      console.log("GET HOMESTOCK FOLDERS ERROR::::::", err);
    }
  };

  const fetchFolders = async () => {
    try {
      const res = await getFolders("STOCKUP_LIST");
      if (res) {
        console.log("GET HOME STOCK FOLDERS SUCCESS::::::", res);
        // setFolderId()
        setStock(res.folders);
      }
    } catch (err: any) {
      console.log("GET HOMESTOCK FOLDERS ERROR::::::", err);
    }
  };

  useEffect(() => {
    fetchFirst();
    // fetchStocks();
    // fetchFolders();
  }, []);

  useEffect(() => {
    setReload(true);

    const timeout = setTimeout(() => {
      setReload(false);
    }, 2000);

    return () => clearTimeout(timeout); // cleanup timeout if `chores` changes again
  }, [stock]);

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
                  Home stock up list
                </ThemedText>
              </View>
            </TouchableOpacity>
          ),
          headerShadowVisible: false,
        }}
      />

      <FullScreenLoader visible={loading} theme={setTheme("CHORES").color} />

      {/* Existing return structure here */}
      {
      // loading ? (
      //   <ActivityIndicator />
      // ) : 
      (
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
                  Home stock up list
                </ThemedText>
                <ThemedText style={styles.headerSubtext}>
                  Manage your stocks here
                </ThemedText>
              </View>
              <Button
                variant="outline"
                title="Add New"
                onPress={() => {
                  setFolderId(null);
                  router.push("/create/new-stock");
                }}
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

            {/* DASHBOARD COUNTER */}
            <View style={styles.dashCount}>
              {count === null
                ? stockCount.map((item, idx: number) => (
                    <View key={idx} style={styles.dashCountView}>
                      <ThemedText style={styles.dashCountNum}>
                        {item.count}
                      </ThemedText>
                      <ThemedText style={styles.dashCountLabel}>
                        {item.label}
                      </ThemedText>
                    </View>
                  ))
                : count.map((item, idx: number) => (
                    <TouchableOpacity
                      onPress={() => {
                        router.push({
                          pathname: "/create/stock-list",
                          params: { route: item.point },
                        });
                      }}
                      key={idx}
                      style={styles.dashCountView}
                    >
                      <ThemedText style={styles.dashCountNum}>
                        {item.count}
                      </ThemedText>
                      <ThemedText style={styles.dashCountLabel}>
                        {item.label}
                      </ThemedText>
                    </TouchableOpacity>
                  ))}
            </View>

            {stock === null || !stock.length ? (
              <Button
                title="Add a new Item"
                onPress={() => {
                  setFolderId(null);
                  router.push("/create/new-stock");
                }}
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
                  data={stock}
                  numColumns={1}
                  style={{
                    paddingVertical: 24,
                    // backgroundColor:"orange",
                    flex: 1,
                    marginBottom: 10,
                  }}
                  refreshControl={
                    <RefreshControl refreshing={false} onRefresh={onRefresh} />
                  }
                  scrollEnabled={true}
                  keyExtractor={(_, idx: number) => idx.toString()}
                  contentContainerStyle={styles.flatContainer}
                  renderItem={({ item }) => (
                    <StockCard
                      title={formatMonth(new Date(item.createdAt))}
                      item={item}
                      reload={reload}
                      loading={refreshing} setLoading={setRefreshing}
                      onPress={() => {}}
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
    // backgroundColor:"yellow"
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
    paddingHorizontal: 10,
    gap: 4,
    alignItems: "center",
    justifyContent: "space-between",
    flex: 1,
  },
  dashCountNum: {
    fontSize: 28,
    lineHeight: 30,
    fontWeight: 400,
    color: Colors["light"].purple,
  },
  dashCountLabel: {
    fontSize: 12,
    lineHeight: 12,
    fontWeight: 400,
    color: Colors["light"].purple,
  },
});

export default HomeStock;
