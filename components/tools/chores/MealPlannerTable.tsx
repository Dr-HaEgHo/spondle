import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { NotificationModal } from "@/components/ui/NotificationModal";
import { Colors } from "@/constants/Colors";
import { useToolStore } from "@/store/tools";
import React, { useState } from "react";
import {
  View,
  StyleSheet,
  Linking,
  Pressable,
  TouchableOpacity,
} from "react-native";

export type CellData = {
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

const MealPlannerTable: React.FC<MealPlannerTableProps> = ({
  days = ["Mon", "Tues", "Wed", "Thurs", "Fri", "Sat", "Sun"],
  meals = ["Breakfast", "Lunch", "Dinner", "Snacks"],
  data = {},
  cellHeight = 50,
  onCellPress,
}) => {
  const { mealDetails, setMealDetails } = useToolStore();
  const [openMealDetails, setOpenMealDetails] = useState<boolean>(false);
  const handleOpenLink = (recipeLink: string) => {
    Linking.openURL(recipeLink);
  };

  return (
    <>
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
                    onPress={() => {
                      onCellPress?.(day, meal, cellData ?? { text: "" });
                      setOpenMealDetails(true);
                      setMealDetails(cellData);
                    }}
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

      <NotificationModal
        title="Meal Details"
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
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {mealDetails !== null && <View style={styles.modalContent}>
            <ThemedText style={styles.headerTitle}>Meal Name</ThemedText>
            <ThemedText style={styles.title}>{mealDetails?.text}</ThemedText>
            <ThemedText style={styles.headerLink2}>Link</ThemedText>
            <TouchableOpacity onPress={() => handleOpenLink(mealDetails?.link)}>
              <ThemedText style={styles.link2}>{mealDetails?.link}</ThemedText>
            </TouchableOpacity>
            
          </View>}

          {/* <ThemedText>
            HI
            {mealDetails.text}
          </ThemedText> */}
        </View>
      </NotificationModal>
    </>
  );
};

export default MealPlannerTable;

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
    width: 50,
  },
  headerCell: {
    flex: 1,
    paddingVertical: 12,
    justifyContent: "center",
    alignItems: "center",
    // borderLeftWidth: 1,
    // borderColor: "#e5e7eb",
  },
  headerText: {
    fontWeight: 500,
    color: "#fff",
    fontSize: 12,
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
    width: 50,
    justifyContent: "center",
    alignItems: "center",
    // borderRightWidth: 1,
  },
  dayText: {
    fontWeight: "500",
    fontSize: 12,
    color: Colors["light"].neutral500,
  },
  cell: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    borderLeftWidth: 1,
    borderTopWidth: 1,
    borderColor: "#e5e7eb",
    padding: 4,
  },
  card: {
    backgroundColor: Colors["light"].purpleLight2,
    width: "100%",
    borderRadius: 3,
    aspectRatio: 1.9,
    padding: 4,
    justifyContent: "space-between",
  },
  cellText: {
    fontSize: 10,
    color: Colors["light"].purpleLight6,
    // backgroundColor: "green",
    lineHeight: 10,
  },
  link: {
    fontSize: 6,
    color: Colors["light"].purpleLight6,
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 12,
    alignItems: "center",
    elevation: 5,
    marginTop: -20
  },
  headerTitle: {
    fontSize: 14,
    fontWeight: 600,
    marginBottom: 4,
    textAlign: "center",
  },
  title: {
    fontSize: 14,
    fontWeight: 400,
    marginBottom: 16,
    textAlign: "center",
  },
  headerLink2: {
    fontSize: 14,
    fontWeight: 600,
    marginBottom: 4,
    textAlign: "center",
  },
  link2: {
    color: "#1E90FF",
    fontSize: 12,
    marginBottom: 20,
    textDecorationLine: "underline",
  },
  closeBtn: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: "#ccc",
    borderRadius: 6,
  },
  closeText: {
    fontWeight: "600",
    color: "#333",
  },
});
