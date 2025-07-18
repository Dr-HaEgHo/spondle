import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useEffect, useState } from "react";
import SpondleCalendar from "@/components/calendar/Spondlecalendar";
import { router, Stack } from "expo-router";
import { getTasksByDate } from "@/constants/homeService";
import Toast from "react-native-toast-message";
import { Colors } from "@/constants/Colors";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import { Entypo, FontAwesome6 } from "@expo/vector-icons";
import {
  formatDateCal,
  formatMonth,
  setColor,
  setTheme,
} from "@/constants/functions";
import Calendar from "@/components/calendar/Calendar";
import Event from "@/components/calendar/Event";
// import { calendarTasks } from "@/constants/data";
import EmptyState from "@/components/ui/EmptyState";
import { useCalendarStore } from "@/store/calendar";
import { Button } from "@/components/ui/Button";
import Loader from "@/components/ui/Loader";

const Events = () => {
  const [date, setDate] = useState<Date>(new Date());
  const [loading, setLoading] = useState<boolean>(false);
  // const [refreshing, setRefreshing] = useState<boolean>(false);
  const [tasks, setTasks] = useState<any[] | null>(null);
  const [visible, setVisible] = useState<boolean>(false);

  const { calendarTasks, setCalendarTasks } = useCalendarStore();

  const handleConfirmStartDate = (date: Date) => {
    setDate(date);
    setVisible(false);
  };

  const hideDatePicker = () => {
    setVisible(false);
  };

  const openDatePicker = () => {
    setVisible(true);
  };

  const fetchEvents = async () => {
    setLoading(true);
    console.log("START DATE THINGY:::::::", date);
    try {
      const res = await getTasksByDate(date);
      if (res) {
        console.log("THESE ARE THE TASKS SUCCESS::::::", res);
        // setCalendarTasks(res.dailyTasks);
      }
      setLoading(false);
    } catch (err) {
      // Toast.show({
      //   type: "error",
      //   text1: "Error Loading tasks",
      // });
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  useEffect(() => {
    console.log("THIS IS THE SET DATE PER TIME", date);
  }, [date]);

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          headerShadowVisible: false,

          headerLeft: () => (
            <View style={styles.headerWrapper}>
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
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.dateWrapper}
                onPress={openDatePicker}
              >
                <Text style={styles.date}>
                  {formatMonth(date).replace(",", "")}
                </Text>
                <Entypo
                  name="chevron-down"
                  size={22}
                  color={Colors["light"].primary}
                />
              </TouchableOpacity>
              <DateTimePickerModal
                isVisible={visible}
                mode="date"
                date={date || new Date()}
                onConfirm={handleConfirmStartDate}
                onCancel={hideDatePicker}
                // optional customizations:
                // locale="en_GB"
                // minimumDate={new Date(date)}
                // maximumDate={new Date(date)}
                // isDarkModeEnabled={true}
              />
            </View>
          ),
          headerRight: () => (
            <View>
              {/* <TouchableOpacity
                style={styles.addWrapper}
                onPress={openDatePicker}
              >
                <FontAwesome6 name="add" size={20} color={Colors["light"].primary} />
              </TouchableOpacity> */}
            </View>
          ),
        }}
      />

      <View style={styles.container}>
        <SpondleCalendar
          setLoading={setLoading}
          selectedDate={date}
          onDatePress={() => date}
        />

        {/* {loading && <ActivityIndicator />} */}

        {/* Dates Grid */}
        {loading ? (
          <Loader />
        ) : calendarTasks === null ? (
          <View style={styles.emptyCont}>
            <Text style={styles.emptyHeader}>Oops!</Text>
            <Text style={styles.emptyText}>something went wrong</Text>
            {/* <Button
              title="refresh"
              buttonStyle={{
                alignSelf: "center",
                paddingHorizontal: 20,
                paddingVertical: 4,
                marginTop: 10,
              }}
              onPress={fetchEvents}
            /> */}
          </View>
        ) : !calendarTasks.length ? (
          <EmptyState
            actionLabel="Add a Task"
            onActionPress={() => {
              router.push("/chores/chores-schedule");
            }}
          />
        ) : (
          <View style={{ flex: 1,}}>
            {/* {loading && <Loader />} */}
            <FlatList
              data={calendarTasks}
              numColumns={1}
              keyExtractor={(item, index) => index.toString()}
              contentContainerStyle={styles.flatCont}
              refreshControl={
                <RefreshControl onRefresh={fetchEvents} refreshing={false} />
              }
              renderItem={({ item }) => (
                <Event
                  description={item.name}
                  start={item.start}
                  end={item.end}
                  onPress={() => {}}
                  bgColor={setColor(item.taskType)}
                />
              )}
            />
          </View>
        )}
      </View>
    </>
  );
};

export default Events;

const styles = StyleSheet.create({
  container: {
    paddingTop: 0,
    paddingHorizontal: 16,
    flex: 1,
    backgroundColor: Colors["light"].background,
  },
  headerWrapper: {
    flexDirection: "row",
    width: "100%",
    // justifyContent: "space-between",
    // backgroundColor:"orange"
  },
  addWrapper: {
    paddingRight: 16,
  },
  dateWrapper: {
    paddingLeft: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  date: {
    color: Colors["light"].primary,
    fontSize: 16,
    fontWeight: 700,
  },
  flatCont: {
    gap: 12,
    // backgroundColor: "yellow",
    // flex: 1
  },
  emptyCont: {
    flex: 1,
    marginBottom: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyHeader: {
    fontSize: 16,
    fontWeight: 600,
    color: Colors["light"].neutral600,
    marginBottom: 4,
  },
  emptyText: {
    fontSize: 12,
    fontWeight: 400,
    color: Colors["light"].neutral500,
  },
});
