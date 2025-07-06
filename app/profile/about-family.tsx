import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { AntDesign, Entypo } from "@expo/vector-icons";
import { router, Stack } from "expo-router";
import { useContext, useEffect, useState } from "react";
import {
  FlatList,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  useColorScheme,
  View,
} from "react-native";
import {
  FamilySetup,
  NotificationFrequencies,
  partnerPrompts,
  topics,
} from "@/constants/data";
import { chat, GlobalContext } from "@/context/context";
import { useFindData } from "@/hooks/useFindData";
import { Colors } from "@/constants/Colors";
import { Dropdown } from "@/components/ui/DropDownInput";
import { CheckInput } from "@/components/ui/CheckInput";
import { useAuthStore } from "@/store/auth";
import { familySchema } from "@/schemas";
import { useFormik } from "formik";
import { getTopicsNoAuth, getUserFamily } from "@/constants/authService";
import { updateFamily } from "@/constants/profileService";
import Toast from "react-native-toast-message";
import { ThemedText } from "@/components/ThemedText";
import { useGoBack } from "@/hooks/useGoBack";

const AboutYourFamily = () => {
  const colorScheme = useColorScheme();
  const { setChat, setChatTheme, seeHeader } = useContext(GlobalContext);
  const [idSelector, setSelector] = useState("");
  const [familySetup, setFamilySetup] = useState("");
  const [topics, setTopics] = useState<any[] | null>([]);
  const [frequency, setFrequency] = useState<string>("");
  const [formButtonDisabled, setFormButtonDisabled] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [selTopics, setSelTopics] = useState<string[]>([]);
  const [familyName, setFamilyName] = useState<string>("");
  const { userProfile } = useAuthStore();
  const [saving, setSaving] = useState<boolean>(false);

  const { goBack } = useGoBack();

  const result = useFindData(partnerPrompts, "selector", idSelector);

  const handleChats = (data: any, sel: string) => {
    const result = data.find((item: chat) => item.selector === sel);
    setChat(result);
  };

  const fetchFamily = async () => {
    try {
      const res = await getUserFamily();
      if (res) {
        console.log("FETCH FAMILY SUCCESS:::::", res.family);
        setValues({
          familyname: res.family.name,
        });
        setFamilySetup(res.family.setup);
        setSelTopics(res.family.topics);
        setFrequency(res.family.notificationFrequency);
      }
    } catch (err) {
      console.log("FETCH FAMILY ERROR:::::", err);
    }
  };

  const fetchTopics = async () => {
    setLoading(true);
    try {
      const response = await getTopicsNoAuth();
      if (response && response.topics) {
        setTopics(response.topics);
        console.log("these are the topics::::", response);
      }

      setLoading(false);
    } catch (err) {
      console.log("AXIOS ERROR::::::::::", err);
      setLoading(false);
    }
  };

  const handleToggleSelectTopics = (id: string) => {
    if (selTopics.includes(id)) {
      setSelTopics(() => {
        return selTopics.includes(id)
          ? selTopics.filter((item) => item !== id)
          : selTopics;
      });
    } else {
      setSelTopics([...selTopics, id]);
    }
  };

  const handleUpdateFamily = async () => {
    setSaving(true);
    const payload = {
      name: values.familyname,
      setup: familySetup,
      topics: selTopics,
      frequency,
    };
    try {
      const res = await updateFamily(payload);
      if (res) {
        console.log("FAMILY UPDATE SUCCESS::::::", res);
        Toast.show({
          type: "success",
          text1: "Updated",
        });
      }
      setSaving(false);
    } catch (err) {
      console.log("FAMILY UPDATE ERROR::::::", err);
      setSaving(false);
    }
  };

  const onSubmit = () => {};

  const {
    values,
    errors,
    touched,
    handleBlur,
    handleChange,
    handleSubmit,
    setValues,
  } = useFormik({
    initialValues: {
      familyname: "",
    },
    validationSchema: familySchema,
    onSubmit,
  });

  console.log("PROFILE DETAILS:::::::", userProfile);

  useEffect(() => {
    if (values.familyname !== "" && !errors.familyname) {
      setFormButtonDisabled(true);
    } else if (loading === true) {
      setFormButtonDisabled(true);
    } else {
      setFormButtonDisabled(false);
    }
    console.log("values", values);
  }, [values, errors, loading]);

  useEffect(() => {
    fetchFamily();
    fetchTopics();
  }, []);

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          headerLeft: () => (
            <TouchableOpacity
              style={{
                marginLeft: 24,
                position: "relative",
              }}
              onPress={() => goBack(2)}
            >
              <Entypo name="chevron-left" size={24} color="#000" />
            </TouchableOpacity>
          ),
          headerShadowVisible: true,
          headerTitle: () => (
            <View style={{ paddingLeft: 16 }}>
              <ThemedText
                style={{ fontSize: 14, fontWeight: 600, color: "black" }}
              >
                About Your Household
              </ThemedText>
            </View>
          ),
          headerTitleAlign: "left",
        }}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 4 }}
        style={styles.safeContainer}
      >
        <Input
          id="familyname"
          value={values.familyname}
          onChangeText={handleChange("familyname")}
          error={errors.familyname as string}
          onBlur={handleBlur}
          touched={touched.familyname as boolean}
          label="Family Name"
          placeholder="The Joes@gmail.com"
        />
        <Dropdown
          label="Family Setup"
          options={FamilySetup}
          value={familySetup}
          onSelect={setFamilySetup}
          placeholder="Grandpar"
        />
        <Dropdown
          label="Notification Frequency"
          options={NotificationFrequencies}
          value={frequency}
          onSelect={setFrequency}
          placeholder="Choose Frequency"
        />
        <ThemedText style={styles.label}>Select Topic of Interest</ThemedText>
        <View style={{ gap: 24 }}>
          {topics &&
            topics.map((item: any, idx: number) => (
              <CheckInput
                key={idx}
                label={item.name}
                isChecked={!!selTopics.includes(item.id)}
                containerStyle={{
                  paddingVertical: 9,
                  paddingHorizontal: 10,
                  borderColor: Colors["light"].borderGray,
                }}
                onToggle={() => handleToggleSelectTopics(item.id)}
              />
            ))}
        </View>
      </ScrollView>
      <View style={styles.buttons}>
        <Button
          title={saving ? "saving" : "Save Changes"}
          onPress={() => {
            handleUpdateFamily();
          }}
          fullWidth={false}
          variant="primary"
          buttonStyle={{
            width: "48%",
            paddingHorizontal: 0,
          }}
          textStyle={{
            fontSize: 14,
          }}
        />
        <Button
          title="Cancel"
          fullWidth={false}
          variant="outline"
          buttonStyle={{
            width: "48%",
          }}
        />
      </View>
    </>
  );
};

export default AboutYourFamily;

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 20,
    backgroundColor: Colors["light"].background,
    paddingBottom: 80,

    // backgroundColor: "purple"
  },
  container: {
    flex: 1,
  },
  names: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  flatContainer: {
    flexDirection: "column",
    justifyContent: "space-between",
    gap: 0,
    marginTop: 0,
    width: "100%",
    // backgroundColor: "brown",
  },
  seeAll: {
    color: "#6B7280",
    backgroundColor: "orange",
    width: 100,
    textAlign: "right",
  },
  item: {
    margin: 8,
    backgroundColor: "#eee",
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
  },
  text: {
    fontWeight: "600",
    fontSize: 16,
  },
  label: {
    marginTop: 8,
    color: "#333",
    fontSize: 14,
    fontWeight: "600",
  },
  buttons: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    backgroundColor: Colors["light"].background,
    paddingTop: 20,
    paddingBottom: 40,
  },
});
