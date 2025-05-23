import { s } from "@/assets/styles/home/home.styles";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { PasswordInput } from "@/components/ui/PasswordInput";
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
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  useColorScheme,
  View,
} from "react-native";
// import { View } from "react-native-safe-area-context";
import { Icon } from "@iconify/react";
import { TaskCard } from "@/components/home/TaskCard";
import { PromptCard } from "@/components/home/PromptCard";
import {
  healthPrompts,
  parentPrompts,
  partnerPrompts,
  tasks,
} from "@/constants/data";
import { chat, GlobalContext } from "@/context/context";
import { useFindData } from "@/hooks/useFindData";
import UploadAvatar from "@/components/profile/UploadAvatar";
import { Colors } from "@/constants/Colors";
import { useAuthStore } from "@/store/auth";
import { useFormik } from "formik";
import { profileSchema, signupSchema } from "@/schemas";

const AboutYou = () => {
  const colorScheme = useColorScheme();
  const { setChat, setChatTheme, setTopics, topics, seeHeader } =
    useContext(GlobalContext);

  const [idSelector, setSelector] = useState("");
  const [formButtonDisabled, setFormButtonDisabled] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [nextButtonDisabled, setNextButtonDisabled] = useState<boolean>(false);
  const { userProfile } = useAuthStore();

  const onSubmit = () => {};

  const { values, errors, touched, handleBlur, handleChange, handleSubmit } =
    useFormik({
      initialValues: {
        firstname: userProfile.firstName,
        lastname: userProfile.lastName,
        email: userProfile.email,
        phone: userProfile.phone ? userProfile.phone : "null" ,
      },
      validationSchema: profileSchema,
      onSubmit,
    });

  const result = useFindData(partnerPrompts, "selector", idSelector);

  const handleChats = (data: any, sel: string) => {
    const result = data.find((item: chat) => item.selector === sel);
    setChat(result);
  };

  console.log("PROFILE DETAILS:::::::", userProfile);

  useEffect(() => {
    if (
      values.firstname !== "" &&
      values.lastname !== "" &&
      values.email !== "" &&
      !errors.firstname &&
      !errors.lastname &&
      !errors.email 
    ) {
      setFormButtonDisabled(true);
    } else if (loading === true) {
      setFormButtonDisabled(true);
    } else {
      setFormButtonDisabled(false);
    }
    console.log("values", values);
  }, [values, errors, loading]);

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          headerShadowVisible: true,
          headerTitleAlign: "left",
        }}
      />
      <View
        style={{
          backgroundColor: Colors["light"].background,
          paddingBottom: 23,
        }}
      >
        <UploadAvatar />
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        style={styles.safeContainer}
      >
        <View style={styles.names}>
          <Input
            id="firstname"
            value={values.firstname}
            onChangeText={handleChange("firstname")}
            error={errors.firstname as string}
            onBlur={handleBlur("firstname")}
            touched={touched.firstname as boolean}
            label="First Name"
            placeholder="Jossie"
            containerStyle={{
              width: "48%",
              }}
          />
          <Input
            id="lastname"
            value={values.lastname}
            onChangeText={handleChange("lastname")}
            error={errors.lastname as string}
            onBlur={handleBlur}
            touched={touched.lastname as boolean}
            label="Last Name"
            placeholder="Joe"
            containerStyle={{
              width: "48%",
              }}
          />
          {/* <Input
            containerStyle={{
              width: "48%",
              }}
              label="First Name"
              placeholder=""
              />
              
              <Input
              containerStyle={{
                width: "48%",
                }}
                label="Last Name"
                placeholder=""
                /> */}
        </View>
        <Input
          id="email"
          value={values.email}
          onChangeText={handleChange("email")}
          error={errors.email as string}
          onBlur={handleBlur}
          touched={touched.email as boolean}
          label="Email Address"
          placeholder="JossieJoe@gmail.com"
        />
        {/* <Input label="Email Address" placeholder="JossieJoe@gmail.com" /> */}
        <Input label="Phone Number" placeholder="" />
        {/* <PasswordInput
          id="password"
          // value={values.password}
          // onChangeText={handleChange("password")}
          // touched={touched.password as boolean}
          touched={true}
          // error={errors.password}
          // onBlur={handleBlur}
          label="Password"
          placeholder="************"
        />
        <PasswordInput
          id="password"
          // value={values.password}
          // onChangeText={handleChange("password")}
          // touched={touched.password as boolean}
          touched={true}
          // error={errors.password}
          // onBlur={handleBlur}
          label="New Password"
          placeholder="************"
        /> */}
      </ScrollView>

      <View style={styles.buttons}>
        <Button
          title="Save Changes"
          disabled={!formButtonDisabled}
          fullWidth={false}
          variant="primary"
          buttonStyle={{
            width: "48%",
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

export default AboutYou;

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 0,
    backgroundColor: Colors["light"].background,
    gap: 28,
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
  buttons: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    backgroundColor: Colors["light"].background,
    paddingTop: 20,
    paddingBottom: 40,
  },
});
