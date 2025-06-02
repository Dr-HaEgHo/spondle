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
import ShoppingCard from "@/components/tools/chores/ShoppingCard";
import EmptyShoppingList from "@/components/tools/chores/EmptyShoppingList";
import { FontAwesome6 } from "@expo/vector-icons";
import { useToolStore } from "@/store/tools";
import MealPlannerTable from "@/components/tools/chores/MealPlannerTable";
import { NotificationModal } from "@/components/ui/NotificationModal";
import { Input } from "@/components/ui/Input";

const image = require("@/assets/icons/shopping-list.png");

const MealPlanning: React.FC = () => {
  const scrollViewRef = useRef<ScrollView>(null);
  const [fontsLoaded] = useFonts({
    Roboto: require("@/assets/fonts/Roboto-Regular.ttf"), // 👈 path to your font file
    "Roboto-Bold": require("@/assets/fonts/Roboto-Bold.ttf"), // (optional) if you have bold version
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [list, setList] = useState<any[] | null>([...Array(2)]);
  const [open, setOpen] = useState<boolean>(false);
  const [formButtonDisabled, setFormButtonDisabled] = useState<boolean>(false);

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
                  Meal Planning Board
                </Text>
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
          paddingTop: 0,
        }}
      >
        <MealPlannerTable
          data={{
            Mon: {
              Breakfast: { text: "Toast", link: "The Link" },
              Lunch: { text: "Salad", link: "Recipe Link" },
              Dinner: {
                text: "Amala and Soul",
                link: "The link here",
              },
            },
          }}
        />
        <Button
          title="Add a Meal"
          onPress={() => router.push("tools/chores/new-meal")}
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
      </EmptyShoppingList>
      <NotificationModal
        title="Rename Template"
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
              setOpen(false);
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

export default MealPlanning;
