import { tabs } from "@/app/create/meal-planning";
import { ThemedText } from "@/components/ThemedText";
import { Colors } from "@/constants/Colors";
import React from "react";
import {
  View,
  StyleSheet,
  Linking,
  Pressable,
  TouchableOpacity,
} from "react-native";

type CellData = {
  text: string;
  link?: string;
};

type MealPlannerTableProps = {
  days?: string[];
  meals?: string[];
  data?: Record<string, Record<string, CellData>>; // data[day][meal] = { text, link }
  cellHeight?: number;
  onCellPress?: (day: string, meal: string, cell: CellData) => void;
};

const meals = [
  { name: "Breakfast", recipe: "Omelete and toasts" },
  {
    name: "Lunch",
    recipe: "Fried rice and chicken",
    link: "http://myfriedricerecipe.com",
  },
];

const MiniMealPlannerTable: React.FC<MealPlannerTableProps> = ({}) => {
  return (
    <View style={styles.container}>
      {/* Header Row */}
      <View style={styles.headerRow}>
        {/* <View style={styles.firstColumnHeader} /> */}
        {tabs.map((meal, idx: number) => (
          <View
            key={idx}
            style={[
              styles.headerCell,
              {
                backgroundColor:
                  meal.name === "M" ? Colors["light"].purpleLight6 :"none" ,
              },
            ]}
          >
            <ThemedText
              style={[
                styles.headerText,
                {
                  color: idx === 0 ? "#fff" : "",
                },
              ]}
            >
              {meal.name}
            </ThemedText>
          </View>
        ))}
      </View>
      <View style={{
        gap: 6
      }}>
        {meals.map((meal, idx: number) => (
        <View
          key={idx}
          style={{
            backgroundColor: Colors["light"].neutral50,
            borderColor: Colors["light"].neutral100,
            borderWidth: 1,
            padding: 2.34,
            borderRadius: 6,
          }}
        >
          <ThemedText
            style={{
              fontSize: 6.25,
              lineHeight: 7.82,
              fontWeight: 700,
              color: "#000",
              marginBottom: 2,
              textTransform: "capitalize",
            }}
          >
            {meal.name.toLowerCase()}
          </ThemedText>
          <View>
            <ThemedText
              style={{
                fontSize: 4.69,
                lineHeight: 7.82,
                fontWeight: 500,
                color: "#000",
              }}
            >
              {meal.recipe}
            </ThemedText>
            {meal.link && (
              <TouchableOpacity>
                <ThemedText
                  style={{
                    fontSize: 4.69,
                    lineHeight: 6,
                    fontWeight: 400,
                    color: Colors["light"].chorePurple,
                    fontStyle: "italic",
                  }}
                >
                  {meal.link}
                </ThemedText>
              </TouchableOpacity>
            )}
          </View>
        </View>
      ))}
      </View>
    </View>
  );
};

export default MiniMealPlannerTable;

const styles = StyleSheet.create({
  container: {
    overflow: "hidden",
    marginTop: 0,
    // backgroundColor:"orange"
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
    // backgroundColor: Colors["light"].purpleLight1, // light purple Colors['light'].purpleLight1
  },
  firstColumnHeader: {
    width: 19,
  },
  headerCell: {
    justifyContent: "center",
    alignItems: "center",
    padding: 4,
    // width: 14,
    // backgroundColor: Colors["light"].purpleLight6,
    borderRadius: 14,
    // borderLeftWidth: 1,
    // borderColor: "#e5e7eb",
  },
  headerTextWhite: {
    color: "#fff",
  },
  headerText: {
    fontWeight: 500,
    color: "#000",
    fontSize: 6.43,
    lineHeight: 8,
  },
  rowWrapper: {
    borderTopWidth: 0,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  row: {
    borderTopWidth: 0,
    // borderWidth: 1,
    flexDirection: "row",
    borderColor: "#e5e7eb",
  },
  dayCell: {
    width: 19,
    // height: 1,
    justifyContent: "center",
    alignItems: "center",
    // borderRightWidth: 1,
  },
  dayText: {
    fontWeight: "500",
    fontSize: 5,
    lineHeight: 5,
    color: Colors["light"].neutral500,
  },
  cell: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    borderLeftWidth: 1,
    borderTopWidth: 1,
    borderColor: "#e5e7eb",
    padding: 1,
    height: 17,
    width: 30,
  },
  card: {
    backgroundColor: Colors["light"].purpleLight2,
    width: "100%",
    borderRadius: 3,
    aspectRatio: 1.9,
    padding: 1,
    justifyContent: "space-between",
  },
  cellText: {
    fontSize: 4,
    color: Colors["light"].purpleLight6,
    // backgroundColor: "green",
    lineHeight: 4,
  },
  link: {
    fontSize: 3,
    color: Colors["light"].purpleLight6,
  },
});
