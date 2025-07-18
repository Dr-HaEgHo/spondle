import {
  View,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  FlatList,
  ActivityIndicator,
} from "react-native";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { Colors } from "@/constants/Colors";
import Entypo from "@expo/vector-icons/Entypo";
import { useEffect, useRef, useState } from "react";
import { ThemedText } from "@/components/ThemedText";
import { getDynamicStock } from "@/constants/toolService";
import { useToolStore } from "@/store/tools";
import { formatDate, formatMonth, setTheme } from "@/constants/functions";
import StockCard from "@/components/tools/chores/StockCard";
import EmptyState from "@/components/ui/EmptyState";
import { useGoBack } from "@/hooks/useGoBack";
import Loader from "@/components/ui/Loader";

const image = require("@/assets/images/chores.png");

const StockList: React.FC = () => {
  const { stockDetails } = useToolStore();
  const { route } = useLocalSearchParams();
  const { goBack } = useGoBack();

  const [metricOpen, setMetricOpen] = useState<boolean>(false);
  const [folders, setFolders] = useState<any | null>(null);
  const [items, setItems] = useState<any | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [headerTitle, setHeaderTitle] = useState<string>("");

  const fetchStock = async () => {
    setLoading(true);
    try {
      const res = await getDynamicStock(route as string);
      if (res) {
        console.log("FETCHING SINGLE TOTAL CALL SUCCESS", res);
        if (res.folders) {
          setFolders(res.folders);
          console.log("WE SET FOLDERS");
        } else {
          setItems(res.items);
          console.log("WE SET ITEMS");
        }
      }
      setLoading(false);
    } catch (err: any) {
      console.log("FETCHING SINGLE TOTAL CALL ERROR", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStock();
  }, [route]);

  useEffect(() => {
    if (route === "/stocks") {
      setHeaderTitle("Total stock");
    }
    if (route === "/stocks/low") {
      setHeaderTitle("Low stock");
    }
    if (route === "/stocks/out") {
      setHeaderTitle("Out of stock");
    }
  }, [route]);

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          headerStyle: {
            backgroundColor: Colors["light"].background, // change to your desired color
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
                goBack(1);
              }}
            >
              <Entypo
                name="chevron-left"
                size={20}
                color={Colors["light"].dashHead}
              />
              <View style={{ paddingLeft: 0 }}>
                <ThemedText style={{ fontSize: 14, fontWeight: 600 }}>
                  {headerTitle}
                </ThemedText>
              </View>
            </TouchableOpacity>
          ),
          headerShadowVisible: false,
        }}
      />

      {/* Existing return structure here */}
      <ScrollView style={styles.container}>
        {loading && <Loader theme={setTheme("CHORES").color} />}
        <View style={styles.contain}>
          {folders === null ? (
            <></>
          ) : !folders.length ? (
            <View
              style={{
                flex: 1,
              }}
            >
              <EmptyState></EmptyState>
            </View>
          ) : (
            folders.map((item: any, idx: number) => (
              <View key={idx}>
                <ThemedText
                  style={{
                    fontSize: 16,
                    fontWeight: 600,
                    lineHeight: 40,
                    marginBottom: 4,
                  }}
                >
                  {formatMonth(new Date(item.createdAt))}
                </ThemedText>
                <StockCard item={item} loading={loading} setLoading={setLoading} onPress={() => {}} />
              </View>
            ))
          )}

          {items === null ? (
            <></>
          ) : !items.length ? (
            <View
              style={{
                flex: 1,
              }}
            >
              <EmptyState></EmptyState>
            </View>
          ) : (
            <View>
              {/* <ThemedText style={{fontSize: 16, fontWeight: 600, lineHeight: 40, marginBottom: 4}}>{formatMonth(new Date(item.createdAt))}</ThemedText> */}
              <StockCard
                // item={}
                // title={formatMonth(new Date(item.end))}
                loading={loading}
                setLoading={setLoading}
                items={items.length ? items : null}
                onPress={() => {}}
              />
            </View>
          )}
          {/* <ThemedText>{formatDate(new Date(folder.createdAt))}</ThemedText> */}
        </View>
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: Colors["light"].background,
  },
  contain: {
    paddingHorizontal: 24,
    flex: 1,
  },
  form: {
    paddingTop: 20,
    gap: 10,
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
    fontSize: 12,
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
  buttons: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: Colors["light"].background,
    paddingTop: 20,
    paddingBottom: 40,
  },
});

export default StockList;
