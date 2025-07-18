import {
  View,
  StyleSheet,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { Colors } from "@/constants/Colors";
import { array } from "yup";
import { useContext, useEffect, useState } from "react";
import { GlobalContext } from "@/context/context";
import { getStock, getStockById } from "@/constants/toolService";
import { router } from "expo-router";
import { useToolStore } from "@/store/tools";
import { ThemedText } from "@/components/ThemedText";
import { formatDate, setTheme } from "@/constants/functions";
import Loader from "@/components/ui/Loader";

const image = require("@/assets/images/chores.png");
const emily = require("@/assets/images/emily.png");

interface CardProps {
  description?: string;
  item?: any;
  items?: any | null;
  title?: string;
  array?: number;
  reload?: boolean;
  loading: boolean;
  onPress: () => void;
  setLoading: Function;
}

const StockCard: React.FC<CardProps> = ({
  description,
  item,
  items,
  title,
  array = 4,
  reload,
  onPress,
  loading,
  setLoading
}) => {
  const { folderId, setFolderId } = useContext(GlobalContext);
  const [list, setList] = useState<any[] | null>(null);
  // const [loading, setLoading] = useState<boolean>(false);
  const { setStockDetails } = useToolStore();

  const getAllStock = async () => {
    // if (folderId === null) return;

    setLoading(true);
    console.log("this is folder iD for stock up::::::", folderId);
    try {
      const res = await getStockById(item.id);
      if (res) {
        console.log("DATA OF STOCK FOLDERS::::::", res);
        setList(res.data.stockItems);
      }
      setLoading(false);
    } catch (err: any) {
      console.log("DATA OF STOCK FOLDERS ERROR::::::", err);
      setLoading(false);
    }
  };

  const setIdAndRoute = (item: any) => {
    setFolderId(item.id);
    setStockDetails(item);
    console.log("STOCK ITEM TO BE PUSHED::::::", item);
    router.push("/create/stock-details");
  };

  useEffect(() => {
    getAllStock();
  }, []);

  useEffect(() => {
    if (reload === true) {
      getAllStock();
    }
  }, [reload]);

  return (
    <View style={styles.container}>
      {title && <ThemedText style={styles.date}>{title}</ThemedText>}

      {/* DETAILS WRAPPER */}
      {
      // loading ? (
      //   <Loader theme={setTheme("CHORES").color} />
      // ) : 
      !items || items === null ? (
        <>
          {list === null ? (
            <View></View>
          ) : (
            list.map((item: any, idx: number) => (
              <TouchableOpacity
                onPress={() => setIdAndRoute(item)}
                key={idx}
                style={styles.detailWrapper}
              >
                {/* DETAILS */}
                <View style={styles.detail}>
                  <ThemedText style={styles.title}>{item.name}</ThemedText>
                  {description && (
                    <ThemedText style={styles.time}>
                      Finally stumbled on something I think will really help us.
                    </ThemedText>
                  )}
                  <View style={styles.timeWrapper}>
                    <ThemedText style={styles.time}>
                      {item.quantity} {item.metric}(s)
                    </ThemedText>
                  </View>
                </View>
              </TouchableOpacity>
            ))
          )}
        </>
      ) : (
        <>
        {
          items.map((item: any, idx: number) => (
              <TouchableOpacity
                onPress={() => setIdAndRoute(item)}
                key={idx}
                style={styles.detailWrapper}
              >
                {/* DETAILS */}
                <View style={styles.detail}>
                  <ThemedText style={styles.title}>{item.name}</ThemedText>
                  {description && (
                    <ThemedText style={styles.time}>
                      Finally stumbled on something I think will really help us.
                    </ThemedText>
                  )}
                  <View style={styles.timeWrapper}>
                    <ThemedText style={styles.time}>
                      {item.quantity} {item.metric}(s)
                    </ThemedText>
                    <View style={{
                      width: 4,
                      height: 4,
                      backgroundColor: Colors['light'].neutral500,
                      borderRadius: 4
                    }}/>
                    <ThemedText style={styles.time}>
                      {formatDate(new Date(item.end))}
                    </ThemedText>
                  </View>
                </View>
              </TouchableOpacity>
            ))
        }</>
      )}
    </View>
  );
};
export default StockCard;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: Colors["light"].tools100,
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 8,
    paddingBottom: 15,
    marginBottom: 20,
  },
  date: {
    color: Colors["light"].neutral500,
    fontWeight: 500,
    fontSize: 12,
    lineHeight: 12,
  },
  detailWrapper: {
    backgroundColor: Colors["light"].background,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginTop: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  detail: {},
  title: {
    fontSize: 12,
    fontWeight: 500,
    color: Colors["light"].neutral600,
    lineHeight: 20,
  },
  timeWrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  time: {
    lineHeight: 20,
    fontSize: 10,
    color: Colors["light"].neutral400,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 3,
    backgroundColor: Colors["light"].neutral400,
  },
  imgWrapper: {
    width: 20,
    height: 20,
    borderRadius: 20,
    alignItems: "center",
    overflow: "hidden",
  },
  img: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
  },
});
