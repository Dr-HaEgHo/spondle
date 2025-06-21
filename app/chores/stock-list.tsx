import {
  View,
  Text,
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
import { useFonts } from "expo-font";
import { useEffect, useRef, useState } from "react";
import { ThemedText } from "@/components/ThemedText";
import { chores, metricUnits, NotificationFrequencies } from "@/constants/data";
import ChoresCard from "@/components/tools/chores/ChoresCard";
import { Input } from "@/components/ui/Input";
import { MultipleDateInput } from "@/components/tools/chores/MultipleDateInput";
import { Button } from "@/components/ui/Button";
import { DropdownPush } from "@/components/tools/chores/DropDownPush";
import ToggleSwitch from "@/components/profile/ToggleSwitch";
import {
  addStock,
  getDynamicStock,
  getStock,
  updateStock,
} from "@/constants/toolService";
import { QuantityInput } from "@/components/tools/chores/QuantityInput";
import { NotificationModal } from "@/components/ui/NotificationModal";
import { useToolStore } from "@/store/tools";
import { formatDate, formatMonth } from "@/constants/functions";
import StockCard from "@/components/tools/chores/StockCard";
import EmptyState from "@/components/ui/EmptyState";

const image = require("@/assets/images/chores.png");

const StockList: React.FC = () => {
  const { stockDetails } = useToolStore();
  const { route } = useLocalSearchParams();

  const [metricOpen, setMetricOpen] = useState<boolean>(false);
  const [folders, setFolders] = useState<any | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [ headerTitle, setHeaderTitle ] = useState<string>("");

  const fetchStock = async () => {
    setLoading(true);
    try {
      const res = await getDynamicStock(route as string);
      if (res) {
        console.log("FETCHING SINGLE TOTAL CALL SUCCESS", res);
        setFolders(res.folders || res.items);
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
    if(route === "/stocks"){
      setHeaderTitle("Total stock")
    }
    if(route === "/stocks/los"){
      setHeaderTitle("Low stock")
    }
    if(route === "/stocks/out"){
      setHeaderTitle("Out of stock")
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
                router.back();
              }}
            >
              <Entypo
                name="chevron-left"
                size={20}
                color={Colors["light"].dashHead}
              />
              <View style={{ paddingLeft: 0 }}>
                <Text style={{ fontSize: 14, fontWeight: 600 }}>
                  {headerTitle}
                </Text>
              </View>
            </TouchableOpacity>
          ),
          headerShadowVisible: false,
        }}
      />

      {/* Existing return structure here */}
      <View style={styles.container}>
        {loading === true && <ActivityIndicator />}
        <View style={styles.contain}>
          {folders === null ? (
            <></>
          ) : !folders.length ? (
            <View style={{
              flex: 1,
            }}>
              <EmptyState></EmptyState>
            </View>
          ) : (
            folders.map((item: any, idx: number) => (
              <View key={idx}>
                <Text style={{fontSize: 16, fontWeight: 600, lineHeight: 40, marginBottom: 4}}>{formatMonth(new Date(item.createdAt))}</Text>
                <StockCard
                  item={item}
                  onPress={() => {
                    router.push("tools/chores/stock-details");
                  }}
                />
              </View>
            ))
          )}
          {/* <Text>{formatDate(new Date(folder.createdAt))}</Text> */}
        </View>
      </View>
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
    flex: 1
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
