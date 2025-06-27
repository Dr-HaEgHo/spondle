import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  FlatList,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import { router, Stack } from "expo-router";
import { Colors } from "@/constants/Colors";
import Entypo from "@expo/vector-icons/Entypo";
import { useFonts } from "expo-font";
import { useContext, useEffect, useRef, useState } from "react";
import { ThemedText } from "@/components/ThemedText";
import {
  cateoryOptions,
  chores,
  NotificationFrequencies,
  weekDays,
} from "@/constants/data";
import ChoresCard from "@/components/tools/chores/ChoresCard";
import { Input } from "@/components/ui/Input";
import { MultipleDateInput } from "@/components/tools/chores/MultipleDateInput";
import { MultipleTimeInput } from "@/components/tools/chores/MultipleTimeInput";
import { Dropdown } from "@/components/ui/DropDownInput";
import { Button } from "@/components/ui/Button";
import { DropdownPush } from "@/components/tools/chores/DropDownPush";
import { GlobalContext } from "@/context/context";
import { addMeals, getFolders } from "@/constants/toolService";
import Toast from "react-native-toast-message";
import { useToolStore } from "@/store/tools";

const image = require("@/assets/images/chores.png");

const NewChore: React.FC = () => {
  const [category, setCategory] = useState<string>("");
  const [mealName, setMealName] = useState<string>("");
  const [day, setDay] = useState<string>("");
  const [link, setLink] = useState<string>("");
  const [formButtonDisabled, setFormButtonDisabled] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(false);
  const { setMeals } = useToolStore();

  const { folderId } = useContext(GlobalContext);

  const fetchMeals = async () => {
    console.log("WE ARE LOADING")
    try {
      const res = await getFolders("MEAL_BOARD");
      if (res) {
        console.log("GET MEAL_PLAN FOLDERS SUCCESS::::::", res);
        setMeals(res.folders);
      }
    } catch (err: any) {
      console.log("GET MEAL_PLAN FOLDERS ERROR::::::", err.message);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    const data = {
      folderId: folderId === null ? "" : folderId,
      name: mealName,
      category: category,
      weekDay: day,
      link: link,
    };
    console.log("meal data::::::", data);
    try {
      const res = await addMeals(data);
      if (res) {
        console.log("ADDED MEAL SUCCESS::::::", res);
        setMealName("");
        setCategory("");
        setDay("");
        setLink("");
        fetchMeals();
        Toast.show({
          type: "success",
          text1: "Meal Added",
        });
        router.back();
      }
      setLoading(false);
    } catch (err: any) {
      console.log("ADDED MEAL ERROR::::::", err);
      Toast.show({
        type: "success",
        text1: "Meal Added",
        text2: err.message,
      });
      setLoading(false);
    }
  };

  useEffect(() => {
    if (category !== "" && mealName !== "" && day !== "" && loading === false) {
      setFormButtonDisabled(true);
    } else {
      setFormButtonDisabled(false);
    }
  }, [category, mealName, day, link, loading]);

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
                  Add a meal
                  {/* {`to ${folderId}`} */}
                </ThemedText>
              </View>
            </TouchableOpacity>
          ),
          headerShadowVisible: false,
        }}
      />

      {/* Existing return structure here */}
      <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
        <View style={styles.container}>
          <View style={styles.contain}>
            <View style={styles.form}>
              <DropdownPush
                label="Category"
                placeholder="Breakfast"
                value={category}
                onSelect={setCategory}
                options={cateoryOptions}
              />
              <Input
                label="Name of meal"
                placeholder="Omlete and toasts"
                value={mealName}
                onChangeText={setMealName}
                inputStyle={{
                  fontSize: 12
                }}
              />
              <DropdownPush
                label="Day of the week"
                placeholder="Select"
                value={day}
                onSelect={setDay}
                options={weekDays}
              />
              <Input
                label="Meal recipe link (Optional)"
                placeholder="https://www.link-to-omelette-and-toast.com"
                value={link}
                onChangeText={setLink}
                inputStyle={{
                  fontSize: 12
                }}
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
                disabled={formButtonDisabled}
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
