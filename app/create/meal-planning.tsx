import {
  View,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { router, Stack } from "expo-router";
import { Colors } from "@/constants/Colors";
import Entypo from "@expo/vector-icons/Entypo";
import { useContext, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import EmptyShoppingList from "@/components/tools/chores/EmptyShoppingList";
import { FontAwesome6 } from "@expo/vector-icons";
import { useToolStore } from "@/store/tools";
import MealPlannerTable, {
  CellData,
} from "@/components/tools/chores/MealPlannerTable";
import { NotificationModal } from "@/components/ui/NotificationModal";
import { Input } from "@/components/ui/Input";
import { GlobalContext } from "@/context/context";
import { getMeals } from "@/constants/toolService";
import { filterMealsByDay, mapMeals, MappedMeals, setTheme } from "@/constants/functions";
import { ThemedText } from "@/components/ThemedText";
import MealDayCard from "@/components/tools/meals/MealDayCard";
import { MealDayLoader } from "@/components/tools/meals/MealDayLoader";
import Loader from "@/components/ui/Loader";

export const tabs = [
  { id: 1, name: "M", day: "MON" },
  { id: 1, name: "T", day: "TUE" },
  { id: 1, name: "W", day: "WED" },
  { id: 1, name: "T", day: "THUR" },
  { id: 1, name: "F", day: "FRI" },
  { id: 1, name: "S", day: "SAT" },
  { id: 1, name: "S", day: "SUN" },
];

const MealPlanning: React.FC = () => {
  const [load, setLoad] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  // const [list, setList] = useState<MappedMeals | null>(null);
  const [list, setList] = useState<any | null>(null);
  const [dayMeals, setDayMeals] = useState<any[] | null>(null);
  const [active, setActive] = useState<string>("MON");
  const [open, setOpen] = useState<boolean>(false);
  const [openMealDetails, setOpenMealDetails] = useState<boolean>(false);
  const [formButtonDisabled, setFormButtonDisabled] = useState<boolean>(false);
  const { meals, mealDetails, setMealDetails } = useToolStore();
  const { folderId, setFolderId } = useContext(GlobalContext);

  const fetchMeal = async (day: string) => {
    setLoad(true);
    console.log("the meal folderID:::::", folderId);
    try {
      const res = await getMeals(folderId as string);
      if (res) {
        console.log("SET OF MEAL TABLE SUCCESS:::::", res.data.meals);
        // filterMealsByDay(active, res.data.meals);

        // setList(res.data.meals);
        setDayMeals(filterMealsByDay(day, res.data.meals));
        setLoad(false);
      }
    } catch (err: any) {
      console.log("SET OF MEAL TABLE ERROR:::::", err);
      setLoad(false);
    }
  };

  const handlePress = () => {
    console.log("BUTTON PRESS WORKING");
    router.push("/create/new-meal");
  };

  const switchTab = (day: string) => {
    setActive(day);
    fetchMeal(day);
    setDayMeals(null);
    // setDayMeals(filterMealsByDay(day,  list))
  };

  useEffect(() => {
    console.log("WE DON DEY LOAD FOR HERE OH");

    fetchMeal(active);
  }, [meals]);

  //   useEffect(() => {
  //   if (reload === true) {
  //     fetchLists(item.id);
  //   }
  // }, [reload]);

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
                  Meal Planning Board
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
          paddingTop: 0,
        }}
      >
        {/* TABS */}
        <View
          style={{
            flexDirection: "row",
            width: "100%",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: -50,
            marginBottom: 30,
            paddingHorizontal: 10,
          }}
        >
          {tabs.map((tab, idx: number) => (
            <TouchableOpacity
              key={idx}
              onPress={() => {
                switchTab(tab.day);
              }}
              style={{
                backgroundColor:
                  active === tab.day ? Colors["light"].chorePurple : "none",
                padding: 10,
                height: 39,
                width: 35,
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 50,
              }}
            >
              <ThemedText 
                style={{
                  fontSize: 16,
                  lineHeight: 18,
                  color:
                    active === tab.day ? Colors["light"].background : "#000",
                }}
              >
                {tab.name}
              </ThemedText>
            </TouchableOpacity>
          ))}
        </View>
        {/* {load && <ActivityIndicator />} */}

        {load ? (
          <View>
            {/* <ActivityIndicator /> */}
            <Loader theme={setTheme("CHORES").color}/>
            {/* {[...Array(3)].map((_, idx: number) => (<MealDayLoader key={idx} />))} */}
          </View>
        ) : dayMeals === null || dayMeals === undefined ? (
          <ThemedText>Oops an error occurred</ThemedText>
        ) : !dayMeals.length ? (
          <ThemedText>Nothing to show</ThemedText>
        ) : (
          <View
            style={{
              gap: 16,
            }}
          >
            {dayMeals.map((item, idx: number) => (
              <MealDayCard
                key={idx}
                meal={item.category}
                recipe={item.name}
                link={item.link}
              />
            ))}
          </View>
        )}
        {/* <MealPlannerTable
          data={list as unknown as Record<string, Record<string, CellData>> | undefined }
        /> */}
        {/* <MealPlannerTable
          data={{ 
            Mon: {
              Breakfast: { text: "Toast", link: "The Link" }, 
              Lunch: { text: "Salad", link: "Recipe Link" },
              Dinner: {
                text: "Amala and Soup",
                link: "The link here", 
              },
              Snacks: {
                text: "Biscuits", link: ""
              }
            },
            Tues: {
              Breakfast: { text: "Toast", link: "The Link" },
              Lunch: { text: "Salad", link: "Recipe Link" },
              Dinner: {
                text: "Amala and Soul",
                link: "The link here",
              },
            }, 
          }}
        /> */}
        <Button
          title="Add a Meal"
          onPress={() => handlePress()}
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
      <NotificationModal
        title="Rename Template"
        titleStyles={{
          textAlign: "left",
        }}
        // subtitle="Enable Push Notification"
        visible={openMealDetails}
        onClose={() => setOpenMealDetails(false)}
        onEnable={() => {
          setOpenMealDetails(false);
          // handle permission logic here
        }}
        setClose={setOpenMealDetails}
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
              setOpenMealDetails(false);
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
              setOpenMealDetails(false);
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
