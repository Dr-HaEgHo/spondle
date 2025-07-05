import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Alert,
} from "react-native";
import dayjs from "dayjs";
import isoWeek from "dayjs/plugin/isoWeek";
import localizedFormat from "dayjs/plugin/localizedFormat";
import { Colors } from "@/constants/Colors";
import { getTasksByDate } from "@/constants/homeService";
import { convertToISO } from "@/constants/functions";
import { useCalendarStore } from "@/store/calendar";
import Toast from "react-native-toast-message";

dayjs.extend(isoWeek);
dayjs.extend(localizedFormat);

const DAYS = ["M", "T", "W", "T", "F", "S", "S"];

type Props = {
  selectedDate?: Date;
  onDatePress?: (date: string) => void;
  loading?: boolean;
  setLoading: Function;
};

const SpondleCalendar: React.FC<Props> = ({
  selectedDate,
  onDatePress,
  loading,
  setLoading,
}) => {
  const [currentDate, setCurrentDate] = useState(dayjs());
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const { setCalendarTasks } = useCalendarStore();

  // Update view if selectedDate comes from outside
  useEffect(() => {
    if (selectedDate) {
      setCurrentDate(dayjs(selectedDate));
      setSelectedDay(dayjs(selectedDate).format("YYYY-MM-DD"));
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
  const isSelected = (day: number) =>
    selectedDay === currentDate.date(day).format("YYYY-MM-DD");

  const handleDayPress = (day: number) => {
    const formatted = currentDate.date(day).format("YYYY-MM-DD");
    setSelectedDay(formatted);
    onDatePress?.(formatted);
    sendDateToBackend(formatted);
  };

  const sendDateToBackend = async (date: string) => {
    console.log("THIS IS THE DATE THINGY::::", date);
    if (!date) return;
    setLoading(true);

    const newDate = convertToISO(date);
    try {
      // Replace with your actual endpoint
      const res = await getTasksByDate(newDate as unknown as Date);
      if(res){
        console.log("SENT TO BE RESPONSE::::", res)
        setCalendarTasks(res.dailyTasks);
      }

      setLoading(false);
    } catch (error) {
      Toast.show({
        type: "error",
        text1: "Couldn't get events"
      })
      setLoading(false);
    }
  };

  const handlePrevMonth = () => {
    setCurrentDate((prev) => prev.subtract(1, "month"));
  };

  const handleNextMonth = () => {
    setCurrentDate((prev) => prev.add(1, "month"));
  };

  useEffect(() => {
    if (selectedDay === null) return;
    sendDateToBackend(selectedDay);
  }, [selectedDay]);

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
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }) =>
          item ? (
            <TouchableOpacity
              style={[
                styles.dateCell,
                isToday(item) && styles.todayCell,
                isSelected(item) && styles.selectedCell,
              ]}
              onPress={() => handleDayPress(item)}
            >
              <Text
                style={[
                  styles.dateText,
                  isToday(item) && styles.todayText,
                  isSelected(item) && styles.selectedText,
                ]}
              >
                {item}
              </Text>

              {isSelected(item) && (
                <View style={styles.dots}>
                  <View style={styles.dot} />
                  {item.toString().length > 1 && <View style={styles.dot} />}
                </View>
              )}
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
    borderBottomWidth: 1,
    borderColor: Colors["light"].neutral300,
    marginBottom: 10,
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
    paddingHorizontal: 0,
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
    color: Colors["light"].primary,
    backgroundColor: Colors["light"].primary50,
    fontWeight: 600,
  },
  highlight: {},
  dots: {
    flexDirection: "row",
    gap: 1,
    position: "absolute",
    bottom: 7,
  },
  dot: {
    width: 4,
    height: 2.5,
    backgroundColor: Colors["light"].primary,
    borderRadius: 4,
  },
  selectedCell: {
    // backgroundColor: "#333",
  },
  selectedText: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    backgroundColor: Colors["light"].primary50,
    fontWeight: "bold",
  },
});
