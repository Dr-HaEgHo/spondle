import { Colors } from "@/constants/Colors";
import React from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";
import MiniMealPlannerTable from "./MiniMealPlannerTable";
import { ThemedText } from "@/components/ThemedText";

type Meal = {
  name: string;
  link: string;
};

type DayMeals = {
  [mealType: string]: Meal | null;
};

type MealPlanData = {
  [day: string]: DayMeals;
};

type Props = {
  data?: any;
  title?: string;
  onPress: () => void;
};

const mealTimes = ["Breakfast", "Lunch", "Dinner", "Snacks"];
const days = ["Mon", "Tues", "Wed",];

export const MealPlanTableCard: React.FC<Props> = ({
  data,
  title = "Meal Plan 1",
  onPress
}) => {
  return (
    <TouchableOpacity onPress={() => onPress()} style={styles.container}>
      <View style={styles.wrapper}>
        <View style={styles.topTable}>
          <View style={styles.tableView}>
            <MiniMealPlannerTable
              
              data={{
                Mon: {
                  Breakfast: { text: "Toast", link: "The Link" },
                  Lunch: { text: "Salad", link: "Recipe Link" },
                  Dinner: {
                    text: "Amala and Soup",
                    link: "The link here",
                  },
                },
              }}
            />
          </View>
        </View>
        <View style={styles.textView}>
          <ThemedText style={styles.text}>{data?.name}</ThemedText>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    // backgroundColor: "blue",
    backgroundColor: Colors["light"].tools100,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
    paddingBottom: 13,
    width: "48%",
  },
  wrapper: {
    backgroundColor: Colors["light"].background,
    borderRadius: 10,
    overflow: "hidden",
    pointerEvents: "none"
  },
  textView: {
    backgroundColor: Colors["light"].purpleLight4,
    paddingVertical: 5,
    paddingHorizontal: 6,
  },
  text: {
    fontSize: 10,
    lineHeight: 12,
    fontWeight: 500,
    color: Colors["light"].neutral700,
  },
  topTable: {
    overflow: "hidden",
    backgroundColor: Colors["light"].background,
    paddingHorizontal: 7,
    justifyContent: "flex-start",
    paddingTop: 10,
  },
  tableView: {
    overflow: "hidden",
  },
});
