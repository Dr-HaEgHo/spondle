import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from "react-native";
import dayjs from "dayjs";
import isoWeek from "dayjs/plugin/isoWeek";
import localizedFormat from "dayjs/plugin/localizedFormat";
import { Colors } from "@/constants/Colors";

dayjs.extend(isoWeek);
dayjs.extend(localizedFormat);

const DAYS = ["M", "T", "W", "T", "F", "S", "S"];

type Props = {
  selectedDate?: Date; // 👈 New prop
  onDatePress: (date: string) => void;
};

const SpondleCalendar: React.FC<Props> = ({ selectedDate, onDatePress }) => {
  const [currentDate, setCurrentDate] = useState(dayjs());
  const [day, setDay] = useState<any[]>([]);

  // 👇 Update calendar when selectedDate changes from parent
  useEffect(() => {
    if (selectedDate) {
      setCurrentDate(dayjs(selectedDate));
    }
  }, [selectedDate]);

  const startOfMonth = currentDate.startOf("month");
  const endOfMonth = currentDate.endOf("month");
  const startDay = startOfMonth.isoWeekday(); // Monday = 1
  const totalDays = endOfMonth.date();

  const daysArray: (number | null)[] = [];

  for (let i = 1; i < startDay; i++) {
    daysArray.push(null); // empty cells
  }

  for (let i = 1; i <= totalDays; i++) {
    daysArray.push(i);
  }

  const isToday = (day: number) => dayjs().isSame(currentDate.date(day), "day");

  const handlePrevMonth = () => {
    setCurrentDate((prev) => prev.subtract(1, "month"));
  };

  const handleNextMonth = () => {
    setCurrentDate((prev) => prev.add(1, "month"));
  };

  useEffect(() => {
    console.log("THE CURRENT DAY", currentDate.date(4));
  }, []);

  return (
    <View style={styles.container}>
      {/* Header */}
      {/* <View style={styles.header}>
        <TouchableOpacity onPress={handlePrevMonth}>
          <Text style={styles.nav}>‹</Text>
        </TouchableOpacity>

        <Text style={styles.monthText}>
          {currentDate.format("MMMM YYYY")}
        </Text>

        <TouchableOpacity onPress={handleNextMonth}>
          <Text style={styles.nav}>›</Text>
        </TouchableOpacity>
      </View> */}

      {/* Day Labels */}
      <View style={styles.daysRow}>
        {DAYS.map((day, idx: number) => (
          <Text key={idx} style={styles.dayLabel}>
            {day}
          </Text>
        ))}
      </View>

      {/* Dates Grid */}
      <FlatList
        data={daysArray}
        numColumns={7}
        keyExtractor={(item, index) => index.toString()}
        style={styles.flatCont}
        renderItem={({ item }) =>
          item ? (
            <TouchableOpacity
              style={[styles.dateCell, isToday(item) && styles.todayCell]}
              onPress={() => {
                onDatePress?.(currentDate.date(item).format("dd"))
                console.log("THE SET DATE::::", )
                // setDay(item.toString().split(""));
              }}
            >
              <Text
                style={[styles.dateText, isToday(item) && styles.todayText]}
              >
                {item}
              </Text>
              { isToday(item) &&
                day.map(() => (
                  <View style={styles.dot}/>
                ))
              }
            </TouchableOpacity>
          ) : (
            <View style={styles.dateCell} />
          )
        }
      />
    </View>
  );
};

export default SpondleCalendar;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    elevation: 2,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
    borderRightColor: "orange",
  },
  nav: {
    fontSize: 12,
    color: "#FF6600",
    fontWeight: "bold",
  },
  monthText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#FF6600",
  },
  daysRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
    paddingHorizontal: 5,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderColor: Colors["light"].neutral300,
    // backgroundColor: "pink",
  },
  dayLabel: {
    width: `${100 / 7}%`,
    height: 15,
    textAlign: "center",
    fontSize: 12,
    fontWeight: "600",
    color: "#333",
  },
  flatCont: {
    borderBottomWidth: 1,
    borderColor: Colors["light"].neutral300,
    paddingBottom: 26,
    marginBottom: 14,
  },
  dateCell: {
    width: `${100 / 7}%`,
    height: 30,
    justifyContent: "center",
    alignItems: "center",
    padding: 3,
    backgroundColor: "none",
  },
  dateText: {
    fontSize: 12,
    fontWeight: 600,
    color: "#333",
  },
  todayCell: {
    // backgroundColor: "#FF6600",
  },
  todayText: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    backgroundColor: Colors["light"].primary50,
    fontWeight: "bold",
  },
  highlight: {},
  dot: {
    width: 4,
    height: 2.5,
    backgroundColor: Colors['light'].primary,
  }
});
