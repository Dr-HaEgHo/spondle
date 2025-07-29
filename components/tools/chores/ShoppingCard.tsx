import {
  View,
  StyleSheet,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { Colors } from "@/constants/Colors";
import { FC, useContext, useEffect, useState } from "react";
import AntDesign from "@expo/vector-icons/AntDesign";
import { shopList } from "@/constants/data";
import { useToolStore } from "@/store/tools";
import { router } from "expo-router";
import { getShoppingList, getShoppingListById } from "@/constants/toolService";
import { GlobalContext } from "@/context/context";
import { reload } from "expo-router/build/global-state/routing";
import { ThemedText } from "@/components/ThemedText";
import Loader from "@/components/ui/Loader";
import { setTheme } from "@/constants/functions";

const image = require("@/assets/images/chores.png");
const emily = require("@/assets/images/emily.png");

interface CheckBoxProps {
  checked: boolean;
  setChecked: Function;
  name: string;
  id?: string;
}

interface ShoppingCardProps {
  item: any;
  reload: boolean;

  // setChecked: Function;
}

export const CheckBox: FC<CheckBoxProps> = ({ checked, setChecked, name }) => {
  const [isChecked, setIsChecked] = useState<boolean>(checked);
  const toggleCheck = () => {
    setIsChecked(!isChecked);
    setChecked(!isChecked);
  };
  return (
    <TouchableOpacity
      onPress={() => toggleCheck()}
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        paddingVertical: 4,
      }}
    >
      <View
        style={{
          width: 15,
          height: 15,
          borderColor: Colors["light"].purple,
          borderWidth: 0.68,
          borderRadius: 3.5,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {isChecked && (
          <AntDesign name="check" size={10} color={Colors["light"].purple} />
        )}
      </View>
      <ThemedText
        style={{
          color: Colors["light"].neutral600,
          fontWeight: 400,
          fontSize: 12,
          lineHeight: 12,
          textDecorationLine: isChecked ? "line-through" : "none",
          // flex: 1
        }}
      >
        {name ?? "Celery"}
      </ThemedText>
    </TouchableOpacity>
  );
};

const ShoppingCard: React.FC<ShoppingCardProps> = ({ item, reload }) => {
  const [checked, setChecked] = useState<boolean>(false);
  const { setShopList } = useToolStore();
  const [listItems, setListItems] = useState<any[] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const { setFolderId } = useContext(GlobalContext);

  const handleOpenList = () => {
    setShopList(item);
    setFolderId(item.id);
    router.push("/create/full-shopping-list");
    console.log("SHOP LIST::::::", item);
  };

  const fetchLists = async (id: string) => {
    setLoading(true);
    console.log("This is the IDEEEEE:::::::", id);
    try {
      const res = await getShoppingListById(id);
      if (res) {
        console.log(
          "EACH LIST ITEM SUCCESS ::::::",
          res.data.shoppingList.shopItem[0]
        );
        setListItems(res.data.shoppingList.shopItem);
      }
      setLoading(false);
    } catch (err: any) {
      console.log("EACH LIST ITEM ERROR ::::::", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLists(item.id);
  }, []);

  useEffect(() => {
    if (reload === true) {
      fetchLists(item.id);
    }
  }, [reload]);

  return (
    <TouchableOpacity onPress={() => handleOpenList()} style={styles.container}>
      <ThemedText style={styles.date}>{item.Category}</ThemedText>

      {/* DETAILS WRAPPER */}
      <View style={styles.detailWrapper}>
        {/* DETAILS */}
        <View style={styles.detail}>
          <ThemedText style={styles.title}>{item.subCategory}</ThemedText>
          <View style={styles.timeWrapper}>
            {/* CHECK ITEM ON THE LIST */}
            <View style={{ gap: 10, pointerEvents: "none" }}>
              {loading ? (
                <Loader theme={setTheme("CHORES").color}/>
              ) : listItems === null ? (
                <>
                  <ThemedText>No data</ThemedText>
                </>
              ) : (
                listItems.map((item: any, idx: number) => (
                  <CheckBox
                    key={idx}
                    setChecked={setChecked}
                    checked={item.marked}
                    name={item.name}
                  />
                ))
              )}
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};
export default ShoppingCard;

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
    fontSize: 18,
    marginLeft: 10,
  },
  detailWrapper: {
    backgroundColor: Colors["light"].background,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginTop: 6,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  detail: {},
  title: {
    fontSize: 14,
    fontWeight: 400,
    color: Colors["light"].neutral600,
    lineHeight: 20,
    marginBottom: 15,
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
