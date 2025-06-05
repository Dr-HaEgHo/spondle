import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  FlatList,
} from "react-native";
import { router, Stack } from "expo-router";
import { Colors } from "@/constants/Colors";
import Entypo from "@expo/vector-icons/Entypo";
import { useFonts } from "expo-font";
import { useRef, useState } from "react";
import { ThemedText } from "@/components/ThemedText";
import { chores, NotificationFrequencies } from "@/constants/data";
import ChoresCard from "@/components/tools/chores/ChoresCard";
import { Input } from "@/components/ui/Input";
import { MultipleDateInput } from "@/components/tools/chores/MultipleDateInput";
import { MultipleTimeInput } from "@/components/tools/chores/MultipleTimeInput";
import { AssingTask } from "@/components/tools/chores/AssignTask";
import { Dropdown } from "@/components/ui/DropDownInput";
import { Button } from "@/components/ui/Button";
import { DropdownPush } from "@/components/tools/chores/DropDownPush";
import ToggleSwitch from "@/components/profile/ToggleSwitch";

const image = require("@/assets/images/chores.png");

const NewChore: React.FC = () => {
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [startTime, setStartTime] = useState(new Date());
  const [endTime, setEndTime] = useState(new Date());
  const [freq, setFreq] = useState("");
  const [formButtonDisabled, setFormButtonDisabled] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const handleSubmit = () => {};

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
                <Text style={{ fontSize: 14, fontWeight: 600 }}>
                  Home stock up list
                </Text>
              </View>
            </TouchableOpacity>
          ),
          headerShadowVisible: false,
        }}
      />

      {/* Existing return structure here */}
      <View style={styles.container}>
        <View style={styles.contain}>
          <View style={styles.form}>
            <Input label="Item Name" placeholder="Breakfast" />
            <Input label="Quantity" placeholder="Omlete and toasts" />
            <MultipleDateInput
            label="How long will this product last"
            startlabel="From"
            endlabel="To"
              startDate={startDate}
              setStartDate={setStartDate}
              endDate={endDate}
              setEndDate={setEndDate}
            />
            <ToggleSwitch

            label="Reminder on low stock"
            containerStyle={{
              padding: 0,
              // paddingVertical: 0,
              backgroundColor:Colors["light"].background,
              borderBottomWidth: 0
            }}
            textStyle={{
              color: Colors["light"].neutral700,
              fontSize: 15,
              fontWeight: 600
            }}
            trackColorOn={Colors["light"].purple}
            value={true}
            onChange={(value) => {
            }}
          />
            <DropdownPush
              label="Set Reminder"
              options={NotificationFrequencies}
              onSelect={() => {}}
            />
          </View>
          <View style={styles.buttons}>
            <Button
              title={loading ? "Saving" : "Save"}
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
    gap: 10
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
