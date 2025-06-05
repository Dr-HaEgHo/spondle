import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  FlatList,
  ActivityIndicator,
  TextInput,
} from "react-native";
import { router, Stack } from "expo-router";
import { Colors } from "@/constants/Colors";
import Entypo from "@expo/vector-icons/Entypo";
import { useFonts } from "expo-font";
import { useRef, useState } from "react";
import { ThemedText } from "@/components/ThemedText";
import { chores, shopList } from "@/constants/data";
import ChoresCard from "@/components/tools/chores/ChoresCard";
import { Button } from "@/components/ui/Button";
import ScheduleCard from "@/components/tools/chores/ScheduleCard";
import EmptyChore from "@/components/tools/chores/EmptyChore";
import ShoppingCard, { CheckBox } from "@/components/tools/chores/ShoppingCard";
import EmptyShoppingList from "@/components/tools/chores/EmptyShoppingList";
import { FontAwesome6 } from "@expo/vector-icons";
import { useToolStore } from "@/store/tools";
import { NotificationModal } from "@/components/ui/NotificationModal";
import { Input } from "@/components/ui/Input";

const image = require("@/assets/icons/shopping-list.png");
const edit = require("@/assets/icons/edit-black.png");

const FullShoppingList: React.FC = () => {
  const scrollViewRef = useRef<ScrollView>(null);
  const [fontsLoaded] = useFonts({
    Roboto: require("@/assets/fonts/Roboto-Regular.ttf"), // 👈 path to your font file
    "Roboto-Bold": require("@/assets/fonts/Roboto-Bold.ttf"), // (optional) if you have bold version
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [list, setList] = useState<any[] | null>([...Array(2)]);
  const { shopList } = useToolStore();
  const [checked, setChecked] = useState<boolean>(false);
  const [openEdit, setOpenEdit] = useState<boolean>(false);
  const [formButtonDisabled, setFormButtonDisabled] = useState<boolean>(false);
  const [note, setNote] = useState("");

  if (!fontsLoaded) {
    return null; // or a loading spinner
  }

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
            <View
              style={{
                marginLeft: 24,
                position: "relative",
                flexDirection: "row",
                alignItems: "center",
                gap: 46,
              }}
            >
              <TouchableOpacity
                onPress={() => {
                  router.back();
                }}
              >
                <Entypo
                  name="chevron-left"
                  size={20}
                  color={Colors["light"].dashHead}
                />
              </TouchableOpacity>
              <View
                style={{
                  paddingLeft: 0,
                  alignItems: "center",
                  flexDirection: "row",
                  gap: 4,
                }}
              >
                <Text style={{ fontSize: 14, fontWeight: 600 }}>Notes</Text>
                <TouchableOpacity
                  onPress={() => setOpenEdit(true)}
                  style={{
                    width: 16,
                    height: 16,
                  }}
                >
                  <Image
                    source={edit}
                    style={{
                      width: "100%",
                      height: "100%",
                      resizeMode: "contain",
                    }}
                  />
                </TouchableOpacity>
              </View>
            </View>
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
         <TextInput
          style={styles.input}
          multiline
          placeholder="Write your note here..."
          value={note}
          onChangeText={setNote}
          textAlignVertical="top"
        />
        <View style={{flex: 1, backgroundColor:"orange"}}></View>
      </EmptyShoppingList>

      <NotificationModal
        title="Rename Template"
        titleStyles={{
          textAlign: "left",
        }}
        // subtitle="Enable Push Notification"
        visible={openEdit}
        onClose={() => setOpenEdit(false)}
        onEnable={() => {
          setOpenEdit(false);
          // handle permission logic here
        }}
        setClose={setOpenEdit}
        actionStyles={{
          flexDirection: "column",
          paddingHorizontal: 18,
        }}
      >
        <View>
          <Input
            label="Template Name"
            // onChangeText={(value) => setRole(value)}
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
            title={loading ? "Saving..." : "Save"}
            buttonStyle={{
              width: "48%",
              alignSelf: "center",
              backgroundColor: Colors["light"].chorePurple,
            }}
            disabled={!formButtonDisabled}
            onPress={() => {
              // addNewRole();
              setOpenEdit(false);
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
              setOpenEdit(false);
              // router.push("/(auth)/signup/interest-topic");
            }}
          />
        </View>
      </NotificationModal>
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
    fontSize: 20,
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
  input: {
    flex: 1,
    fontSize: 16,
    backgroundColor: "#f9f9f9",
    borderRadius: 8,
    color: "#333",
  },
  title: {
    fontSize: 16,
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
