import {
  View,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { router, Stack } from "expo-router";
import { Colors } from "@/constants/Colors";
import Entypo from "@expo/vector-icons/Entypo";
import { useCallback, useContext, useEffect, useRef, useState } from "react";
import EmptyShoppingList from "@/components/tools/chores/EmptyShoppingList";
import { useToolStore } from "@/store/tools";
import {
  getShoppingListById,
  updateShoppingItem,
} from "@/constants/toolService";
import { GlobalContext } from "@/context/context";
import { CheckBox } from "@/components/tools/chores/ShoppingCard";
import { debounce, setTheme } from "@/constants/functions";
import { ThemedText } from "@/components/ThemedText";
import { useGoBack } from "@/hooks/useGoBack";
import Loader from "@/components/ui/Loader";
import Toast from "react-native-toast-message";

const image = require("@/assets/icons/shopping-list.png");

const FullShoppingList: React.FC = () => {
  const scrollViewRef = useRef<ScrollView>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [list, setList] = useState<any[] | null>(null);
  const [listItems, setListItems] = useState<any[] | null>(null);
  const { shopList } = useToolStore();
  const [checked, setChecked] = useState<boolean>(false);
  const { folderId } = useContext(GlobalContext);
  const { goBack } = useGoBack();

  const fetchLists = async (id: string) => {
    setLoading(true);
    console.log("This is the IDEEEEE:::::::", id);
    try {
      const res = await getShoppingListById(id);
      if (res) {
        console.log(
          "EACH LIST ITEM FULL SUCCESS ::::::", 
          res.data.shoppingList.shopItem
        );
        setListItems(res.data.shoppingList.shopItem);
      }
      setLoading(false);
    } catch (err: any) {
      console.log("EACH LIST ITEM ERROR ::::::", err);
      setLoading(false);
    }
  };

  const updateItem = async (item: any) => {
    setLoading(true);
    console.log("This is the IDEEEEE:::::::", item.id);
    const data = {
      itemId: item.id,
      marked: item.marked,
    };
    console.log("THIS IS TEH NEW ITEM DEBOUNCE::::::", data);
    try {
      const res = await updateShoppingItem(data);
      if (res) {
        console.log(
          "EACH LIST ITEM FULL SUCCESS ::::::",
          res.data.shoppingList.shopItem
        );
        setListItems(res.data.shoppingList.shopItem);
      }
      setLoading(false);
    } catch (err: any) {
      console.log("EACH LIST ITEM ERROR ::::::", err.message);
      setLoading(false);
      Toast.show({
        type: "error",
        text1: "Error updating item",
    })
    }
  };

  // const debouncedUpdate = useCallback(debounce(updateItem, 2000), []);

  const handleChange = (item: any, value: any) => {
    let newItem = { ...item, marked: value };
    console.log("THIS IS TEH NEW ITEM OHHHHH::::::", newItem)
    // debouncedUpdate(newItem);
    updateItem(newItem);
    setChecked(value);
  };

  useEffect(() => {
    fetchLists(shopList.id);
    // fetchLists(folderId as unknown as string);
  }, [folderId]);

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
                goBack(1);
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

      {/* Existing return structure here */}
      <EmptyShoppingList
        containerStyles={{
          padding: 24,
          paddingTop: 33,
        }}
      >
        {loading === true && <Loader theme={setTheme("CHORES").color}/>}
        <ThemedText style={styles.category}>{shopList.Category}</ThemedText>
        <View style={styles.detail}>
          <ThemedText style={styles.title}>{shopList.subCategory}</ThemedText>
          <View style={styles.timeWrapper}>
            {/* CHECK ITEM ON THE LIST */}
            <View style={{ gap: 18 }}>
              {listItems === null ? (
                <></>
              ) : (
                listItems.map((item: any, idx: number) => (
                  <CheckBox
                    key={idx}
                    setChecked={(val: any) => {
                      setChecked(val);
                      handleChange(item, val);
                    }}
                    checked={item?.marked}
                    name={item?.name}
                    id={item.id}
                  />
                ))
              )}
            </View>
          </View>
        </View>
      </EmptyShoppingList>
    </>
  );
};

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
  category: {
    color: Colors["light"].foreground,
    fontWeight: 500,
    fontSize: 18,
    marginBottom: 16,
    // marginLeft: 10,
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
    color: Colors["light"].foreground,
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

export default FullShoppingList;
