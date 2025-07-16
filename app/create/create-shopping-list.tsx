import {
  View,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import { router, Stack } from "expo-router";
import { Colors } from "@/constants/Colors";
import Entypo from "@expo/vector-icons/Entypo";
import { useContext, useEffect, useState } from "react";
import { categories, subcategories } from "@/constants/data";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { FontAwesome6 } from "@expo/vector-icons";
import { NotificationModal } from "@/components/ui/NotificationModal";
import { DropdownPush } from "../../components/tools/chores/DropDownPush";
import {
  addCategory,
  addShoppingList,
  addSubCategory,
  getCategories,
  getShoppingList,
} from "@/constants/toolService";
import ShoppingListItem from "@/components/tools/chores/ShoppingListItem";
import { AddShopItem } from "@/components/tools/chores/AddShopItem";
import { GlobalContext } from "@/context/context";
import Toast from "react-native-toast-message";
import { useToolStore } from "@/store/tools";
import { ThemedText } from "@/components/ThemedText";
import { useGoBack } from "@/hooks/useGoBack";

const image = require("@/assets/images/chores.png");

const NewChore = () => {
  const { folderId } = useContext(GlobalContext);
  const { goBack } = useGoBack();

  const [cat, setCat] = useState<string>("");
  const [subCat, setSubCat] = useState<string>("");
  const [subCatId, setSubCatId] = useState<string>("");
  const [items, setItems] = useState<string[]>([]);
  const [open, setOpen] = useState<boolean>(false);
  const [subOpen, setSubOpen] = useState<boolean>(false);

  const [catItem, setCatItem] = useState<any | null>(null);
  const [formButtonDisabled, setFormButtonDisabled] = useState<boolean>(false);
  const [catDisable, setCatDisable] = useState<boolean>(false);
  const [subCatDisable, setSubCatDisable] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [catList, setCatList] = useState<any[]>([]);
  const [subCatList, setSubCatList] = useState<any[]>([]);
  const [catName, setCatName] = useState<string>("");
  const [subCatName, setSubCatName] = useState<string>("");
  const [loadCat, setLoadCat] = useState<boolean>(false);
  const [catId, setCatId] = useState<string>("");

  const { setShoppingList } = useToolStore();

  const fetchShoppingList = async () => {
    const payload = {};
    try {
      const res = await getShoppingList();
      if (res) {
        console.log("SHOPPING_LIST_SUCCESS::::::", res.data.shoppingLists[0]);
        setShoppingList(res.data.shoppingLists);
      }
    } catch (err: any) {}
  };

  // const debouncedSearch = useCallback(debounce(searchProducts, 2000), []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // debouncedSearch(e.target.value);
  };

  const handleSelectCategory = (item: any) => {
    console.log("CAT SELECTED:::::", item);
    setCat(item);
    // setCatItem(item);
  };

  const fetchCategory = async () => {
    console.log("WE DEY FETCH OH");
    try {
      const res = await getCategories();
      if (res) {
        console.log("CATEGORIES::::", res);
        setCatList(res.categories);
      }
    } catch (err: any) {}
  };

  const addNewCategory = async () => {
    setLoadCat(true);
    const data = {
      name: catName,
    };
    console.log("CATEGORY DATA ::::::", data);
    try {
      const res = await addCategory(data);
      if (res) {
        console.log("ADD CATEGORIES::::", res);
        fetchCategory();
        // setCatList(res)
      }
      setCatName("");
      setLoadCat(false);
      setOpen(false);
    } catch (err: any) {
      console.log("ADD CATEGORIES ERROR::::", err);
      setLoadCat(false);
    }
  };

  const addNewSubCategory = async () => {
    setLoadCat(true);
    const data = {
      categoryId: catId,
      name: subCatName,
    };
    console.log("SUB CATEGORY DATA ::::::", data);
    try {
      const res = await addSubCategory(data);
      if (res) {
        console.log("SUB CATEGORIES::::", res);
        // setCatList(res)
        fetchCategory();
        setSubOpen(false);
      }
      setSubCatName("");
      setLoadCat(false);
    } catch (err: any) {
      setLoadCat(false);
    }
  };

  const fetchSubCategory = async () => {};

  const handleSubmit = async () => {
    const data = {
      folderId: folderId as unknown as string,
      subCategoryId: subCatId,
      items,
    };
    try {
      const res = await addShoppingList(data);
      if (res) {
        console.log("ADD SHOPPING LIST SUCCESS::::::", res);
        fetchShoppingList();
        // Toast.show({
        //   type: "success",
        //   text1: "List Added!",
        // });
        router.back();
      }
    } catch (err: any) {
      console.log("ADD SHOPPING LIST ERROR::::::", err);
    }
    console.log("SHOPPING LIST DATA", data);
  };

  useEffect(() => {
    setCatItem(catList.filter((n: any) => (n.name === cat ? n.name : null)));
    const selectedCat = catList.find((n: any) => n.name === cat);
    setCatId(selectedCat ? selectedCat.id : null);
    console.log("CAT ITEM NOW::::::", catId);
  }, [cat, catList]);

  useEffect(() => {
    if (catItem === null) return;
    const selectedSubCat = catItem[0].subCategories.find(
      (n: any) => n.name === subCat
    );
    setSubCatId(selectedSubCat ? selectedSubCat.id : null);

    console.log("THE SUBCAT IDEEEE:::::::", subCatId);
  }, [subCat]);

  useEffect(() => {
    if (subCatId !== "" && items.length) {
      setFormButtonDisabled(true);
    } else {
      setFormButtonDisabled(false);
    }
  }, [subCatId, items]);

  useEffect(() => {
    if (catName !== "") {
      setCatDisable(true);
    } else {
      setCatDisable(false);
    }
  }, [catName]);

  useEffect(() => {
    if (subCatName !== "") {
      setSubCatDisable(true);
    } else {
      setSubCatDisable(false);
    }
  }, [subCatName]);

  useEffect(() => {
    fetchCategory();
  }, []);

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
                <ThemedText
                  style={{ fontSize: 14, fontWeight: 600, color: "black" }}
                >
                  Create a shopping list
                </ThemedText>
              </View>
            </TouchableOpacity>
          ),
          headerShadowVisible: false,
        }}
      />

      {/* <TouchableOpacity onPress={logValues}>
  <ThemedText>This is where we press</ThemedText>
</TouchableOpacity> */}
      {/* Existing return structure here */}
      <ScrollView style={styles.container}>
        <View style={styles.contain}>
          <View style={styles.form}>
            <DropdownPush
              label="Category"
              options={catList.map((item) => ({
                label: item.name,
                value: item.name,
              }))}
              value={cat}
              onSelect={(value) => handleSelectCategory(value)}
              setAddOpen={setOpen}
              ctaTitle="Add new category"
            />
            {catItem === null || !catItem.length ? null : (
              <DropdownPush
                label="Sub category"
                options={catItem[0].subCategories.map((item: any) => ({
                  label: item.name,
                  value: item.name,
                }))}
                value={subCat}
                onSelect={setSubCat}
                setAddOpen={setSubOpen}
                ctaTitle="Add new sub category"
              />
            )}

            <View
              style={{
                gap: 8,
                marginTop: 8,
              }}
            >
              {items !== null && items.length
                ? items.map((item, idx: number) => (
                    <ShoppingListItem
                      key={idx}
                      name={item}
                      deleteAction={(input: string) => {
                        setItems((prev) =>
                          prev.filter((item) => item !== input)
                        );
                      }}
                    />
                  ))
                : ""}
            </View>

            <AddShopItem
              values={items as string[]}
              onAdd={(input: string) => {
                setItems((prev) =>
                  prev?.includes(input)
                    ? prev.filter((item) => item !== input)
                    : [...prev, input]
                );
              }}
            />
            {/* <Button
              title="Add new item"
              variant="outline"
              buttonStyle={{
                width: "100%",
                borderColor: Colors["light"].neutral400,
                paddingVertical: 12,
                paddingHorizontal: 10,
                borderRadius: 16,
                marginTop: 14,
                justifyContent: "flex-start",
              }}
              textStyle={{
                color: Colors["light"].neutral700,
              }}
              iconFront={
                <FontAwesome6
                  name="add"
                  size={14}
                  color={Colors["light"].neutral700}
                />
              }
            /> */}
          </View>
          <View style={styles.buttons}>
            <Button
              title={loading ? "Saving" : "Save Changes"}
              fullWidth={false}
              variant="primary"
              onPress={() => handleSubmit()}
              disabled={!formButtonDisabled}
              buttonStyle={{
                backgroundColor: Colors["light"].chorePurple,
                width: "48%",
                paddingHorizontal: 0,
              }}
            />
            <Button
              title="Cancel"
              fullWidth={false}
              onPress={() => router.back()}
              variant="outline"
              textStyle={{
                color: Colors["light"].chorePurple,
              }}
              buttonStyle={{
                borderColor: Colors["light"].chorePurple,
                width: "48%",
              }}
            />
          </View>
        </View>
      </ScrollView>

      <NotificationModal
        title="Add new category"
        titleStyles={{
          textAlign: "left",
        }}
        // subtitle="Enable Push Notification"
        visible={open}
        onClose={() => setOpen(false)}
        onEnable={() => {
          setOpen(false);
          // handle permission logic here
        }}
        setClose={setOpen}
        actionStyles={{
          flexDirection: "column",
          paddingHorizontal: 18,
        }}
      >
        <View>
          <Input
            label="Category Name"
            value={catName}
            onChangeText={setCatName}
            labelStyle={{
              fontWeight: 500,
              fontSize: 12,
            }}
            containerStyle={{
              marginBottom: 26,
              marginTop: -6,
            }}
            placeholder=""
          />
        </View>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Button
            title={loadCat ? "Saving..." : "Save"}
            buttonStyle={{
              width: "48%",
              alignSelf: "center",
              backgroundColor: Colors["light"].chorePurple,
            }}
            disabled={!catDisable}
            onPress={() => {
              addNewCategory();
              // setOpen(false);
            }}
          />
          <Button
            title="Cancel"
            variant="outline"
            buttonStyle={{
              width: "48%",
              alignSelf: "center",
              borderColor: Colors["light"].chorePurple,
            }}
            textStyle={{
              color: Colors["light"].chorePurple,
            }}
            onPress={() => {
              setOpen(false);
              // router.push("/(auth)/signup/interest-topic");
            }}
          />
        </View>
      </NotificationModal>

      <NotificationModal
        title="Add new sub category"
        titleStyles={{
          textAlign: "left",
        }}
        // subtitle="Enable Push Notification"
        visible={subOpen}
        onClose={() => setSubOpen(false)}
        onEnable={() => {
          setOpen(false);
          // handle permission logic here
        }}
        setClose={setSubOpen}
        actionStyles={{
          flexDirection: "column",
          paddingHorizontal: 18,
        }}
      >
        <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
          <View>
            <View>
              <Input
                label="Sub category Name"
                // onChangeText={(value) => setRole(value)}
                labelStyle={{
                  fontWeight: 500,
                  fontSize: 12,
                }}
                value={subCatName}
                onChangeText={setSubCatName}
                containerStyle={{
                  marginBottom: 26,
                  marginTop: -6,
                }}
                placeholder=""
              />
            </View>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Button
                title={loadCat ? "Saving..." : "Save"}
                buttonStyle={{
                  width: "48%",
                  alignSelf: "center",
                  backgroundColor: Colors["light"].chorePurple,
                }}
                disabled={!subCatDisable}
                onPress={() => {
                  // addNewRole();
                  addNewSubCategory();
                  // setSubOpen(false);
                }}
              />
              <Button
                title="Cancel"
                variant="outline"
                buttonStyle={{
                  width: "48%",
                  alignSelf: "center",
                  borderColor: Colors["light"].chorePurple,
                }}
                textStyle={{
                  color: Colors["light"].chorePurple,
                }}
                onPress={() => {
                  setSubOpen(false);
                  // router.push("/(auth)/signup/interest-topic");
                }}
              />
            </View>
          </View>
        </TouchableWithoutFeedback>
      </NotificationModal>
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
  },
  form: {
    paddingTop: 20,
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

export default NewChore;
