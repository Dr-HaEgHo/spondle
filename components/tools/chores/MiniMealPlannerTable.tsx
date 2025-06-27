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

const MiniMealPlannerTable: React.FC<MealPlannerTableProps> = ({
  days = ["Mon", "Tues", "Wed"],
  meals = ["Breakfast", "Lunch", "Dinner", "Snacks"],
  data = {},
  cellHeight = 17,
  onCellPress,
}) => {
  return (
    <View style={styles.container}>
      {/* Header Row */}
      <View style={styles.headerRow}>
        <View style={styles.firstColumnHeader} />
        {meals.map((meal) => (
          <View key={meal} style={styles.headerCell}>
            <ThemedText style={styles.headerText}>{meal}</ThemedText>
          </View>
        ))}
      </View>

      <View style={styles.rowWrapper}>
        {/* Body Rows */}
        {days.map((day) => (
          <View key={day} style={styles.row}>
            {/* Day Label */}
            <View style={styles.dayCell}>
              <ThemedText style={styles.dayText}>{day}</ThemedText>
            </View>

            {/* Meal Cells */}
            {meals.map((meal) => {
              const cellData = data?.[day]?.[meal];
              return (
                <TouchableOpacity
                  key={meal}
                  style={[styles.cell, { height: cellHeight }]}
                  onPress={() =>
                    onCellPress?.(day, meal, cellData ?? { text: "" })
                  }
                >
                  {cellData?.text || cellData?.link ? (
                    <View style={styles.card}>
                      <ThemedText style={[styles.cellText]}>
                        {cellData?.text || ""}
                      </ThemedText>
                      <ThemedText style={[cellData?.link && styles.link]}>
                        {cellData?.link || ""}
                      </ThemedText>
                    </View>
                  ) : (
                    ""
                  )}
                </TouchableOpacity>
              );
            })}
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
    marginTop: -36,
  },
  headerRow: {
    flexDirection: "row",
    backgroundColor: Colors["light"].purpleLight1, // light purple Colors['light'].purpleLight1
  },
  firstColumnHeader: {
    width: 19,
  },
  headerCell: {
    flex: 1,
    paddingVertical: 4,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 40
    // borderLeftWidth: 1,
    // borderColor: "#e5e7eb",
  },
  headerText: {
    fontWeight: 500,
    color: "#fff",
    fontSize: 4,
    lineHeight: 6,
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
