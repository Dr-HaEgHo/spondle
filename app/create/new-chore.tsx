import {
  View,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import { router, Stack } from "expo-router";
import { Colors } from "@/constants/Colors";
import Entypo from "@expo/vector-icons/Entypo";
import { useContext, useEffect, useState } from "react";
import { NotificationFrequencies } from "@/constants/data";
import { Input } from "@/components/ui/Input";
import { MultipleDateInput } from "@/components/tools/chores/MultipleDateInput";
import { MultipleTimeInput } from "@/components/tools/chores/MultipleTimeInput";
import { AssignTask } from "@/components/tools/chores/AssignTask";
import { Dropdown } from "@/components/ui/DropDownInput";
import { Button } from "@/components/ui/Button";
import { NotificationModal } from "@/components/ui/NotificationModal";
import { useMessagesStore } from "@/store/messages";
import { SelectableUserItem } from "@/components/tools/chores/SelectableUserItem";
import { addChores, getChores } from "@/constants/toolService";
import {
  consolidateTimestamp,
  formatDateCons,
  formatTimeCons,
} from "@/constants/functions";
import { GlobalContext } from "@/context/context";
import Toast from "react-native-toast-message";
import { useToolStore } from "@/store/tools";
import { ThemedText } from "@/components/ThemedText";

const image = require("@/assets/images/chores.png");

const NewChore: React.FC = () => {
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [startTime, setStartTime] = useState(new Date());
  const [endTime, setEndTime] = useState(new Date());
  const [choreName, setChoreName] = useState<string>("");
  const [freq, setFreq] = useState("");
  const [formButtonDisabled, setFormButtonDisabled] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [assignees, setAssignees] = useState<any[]>([]);
  const [openAdd, setOpenAdd] = useState<boolean>(false);
  const [start, setStart] = useState<Date>();
  const [end, setEnd] = useState<Date>();
  const [people, setPeople] = useState<any[]>([]);

  const { familyMembers } = useMessagesStore();
  const { folderId } = useContext(GlobalContext);
  const { setChores } = useToolStore();

  const fetchChores = async () => {
    try {
      // const res = await getFolders("CHORES");
      let formattedData: any[] | null = null;
      const res = await getChores();
      if (res) {
        console.log(
          "GET CHORE FOLDERS SUCCESS::::::",
          res.data.currentWeekChores[0]
        );
        if (res.data.currentWeekChores.length) {
          formattedData = [
            { title: "This Week", chores: res.data.currentWeekChores },
            { title: "Upcoming", chores: res.data.upcomingChores },
          ];
        }
        setChores(formattedData);
      }
    } catch (err: any) {
      // console.log("GET CHORE FOLDERS ERROR::::::", err.message);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    let userIdees: string[] = assignees.map((item) => item.id);

    const payload = {
      folderId: folderId === null ? "" : folderId,
      name: choreName,
      start: start as unknown as string,
      end: end as unknown as string,
      frequency: freq,
      userIds: userIdees,
    };

    try {
      console.log("THIS IS THE PAYLOAD OF ADD CHORE::::::", payload);
      const res = await addChores(payload);
      if (res) {
        console.log("ADD CHORE SUCCESS::::::", res);
        setChoreName("");
        setAssignees([]);
        setFreq("");
        fetchChores();
        router.back();
        // Toast.show({
        //   type: "success",
        //   text1: "Chore Added!",
        // });
      }
      setLoading(false);
    } catch (err: any) {
      console.log("ADD CHORE ERROR::::::", err);
      Toast.show({
        type: "error",
        text1: "Something went wrong",
        text2: err.message,
      });
      setLoading(false);
    }
  };

  // const doSth = () => {};

  useEffect(() => {
    if (choreName !== "" && assignees.length && loading === false) {
      setFormButtonDisabled(true);
    } else if (loading === true) {
      setFormButtonDisabled(true);
    } else {
      setFormButtonDisabled(false);
    }
  }, [choreName, assignees, freq]);

  useEffect(() => {
    setStart(
      consolidateTimestamp(formatDateCons(startDate), formatTimeCons(startTime))
    );
    setEnd(
      consolidateTimestamp(formatDateCons(endDate), formatTimeCons(endTime))
    );

    // console.log("START",formatDate(start as Date));
    // console.log("END", formatDate(end as Date));
  }, [startDate, endDate, startTime, endTime]);

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          headerStyle: {
            backgroundColor: Colors["light"].background, // change to your desired color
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
                <ThemedText style={{ fontSize: 14, fontWeight: 600, color: "black" }}>
                  Add new chore
                </ThemedText>
              </View>
            </TouchableOpacity>
          ),
          headerShadowVisible: false,
        }}
      />
      {/* <TouchableOpacity onPress={doSth}>
        <ThemedText>I will press here: {folderId}</ThemedText>
      </TouchableOpacity> */}
      {/* Existing return structure here */}
      <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()} >
        <View style={styles.container}>
          <View style={styles.contain}>
            <View style={styles.form}>
              <Input
                label="Chore Name"
                value={choreName}
                onChangeText={setChoreName}
                inputStyle={{
                  fontSize: 12
                }}
                labelStyle={{
                  fontSize: 12
                }}
              />
              <MultipleDateInput
                label="Add Date"
                startDate={startDate}
                setStartDate={setStartDate}
                endDate={endDate}
                setEndDate={setEndDate}
              />
              <MultipleTimeInput
                label="Add Time"
                startTime={startTime}
                setStartTime={setStartTime}
                endTime={endTime}
                setEndTime={setEndTime}
              />
              <AssignTask
                people={assignees}
                label="Assign Task"
                onAdd={() => {
                  setOpenAdd(true);
                  setPeople(assignees);
                }}
              />
              <Dropdown
                label="Chore Frequency"
                options={NotificationFrequencies}
                value={freq}
                onSelect={setFreq}
                inputStyle={{
                  fontSize: 12
                }}
              />
            </View>
            <View style={styles.buttons}>
              <Button
                title={loading ? "Saving" : "Save Changes"}
                fullWidth={false}
                variant="primary"
                onPress={() => handleSubmit()}
                disabled={!formButtonDisabled}
                buttonStyle={{
                  backgroundColor: Colors["light"].chorePurple,
                  width: "48%",
                }}
              />
              <Button
                title="Cancel"
                fullWidth={false}
                onPress={() => router.back()}
                variant="outline"
                textStyle={{
                  color: Colors["light"].chorePurple,
                }}
                buttonStyle={{
                  borderColor: Colors["light"].chorePurple,
                  width: "48%",
                }}
              />
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>

      <NotificationModal
        title="Assign Task"
        titleStyles={{
          textAlign: "left",
        }}
        // subtitle="Enable Push Notification"
        visible={openAdd}
        onClose={() => setOpenAdd(false)}
        onEnable={() => {
          setOpenAdd(false);
          // handle permission logic here
        }}
        setClose={setOpenAdd}
        actionStyles={{
          flexDirection: "column",
          paddingHorizontal: 18,
        }}
      >
        <View>
          {familyMembers?.map((item: any, idx: number) => (
            <SelectableUserItem
              key={idx}
              label={item.role}
              name={item.firstName + " " + item.lastName}
              photoUrl={item.photoUrl}
              onPress={() => {
                setPeople((prev) =>
                  prev.includes(item)
                    ? prev.filter((person) => person.id !== item.id)
                    : [...prev, item]
                );
                // setPeople([...people, item])
              }}
              selected={people.includes(item)}
            />
          ))}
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
            // disabled={!formButtonDisabled}
            onPress={() => {
              // addNewRole();
              setAssignees(people);
              setOpenAdd(false);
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
              setOpenAdd(false);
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
    backgroundColor: Colors["light"].background,
  },
  contain: {
    paddingHorizontal: 24,
  },
  form: {
    paddingTop: 20,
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
    fontSize: 12,
    fontWeight: 400,
  },
  imageView: {
    right: 0,
    width: 66,
    height: 66,
    borderRadius: 999,
    backgroundColor: "#8959C6",
    overflow: "hidden",
    padding: 12,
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
  buttons: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: Colors["light"].background,
    paddingTop: 20,
    paddingBottom: 40,
  },
});

export default NewChore;
