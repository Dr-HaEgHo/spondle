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
import * as ImagePicker from "expo-image-picker";
import { updateProfile } from "@/constants/profileService";
import Toast from "react-native-toast-message";
import { getUserProfile } from "@/constants/authService";

const AboutYou = () => {
  const colorScheme = useColorScheme();
  const { setChat, setChatTheme, setTopics, topics, seeHeader } =
    useContext(GlobalContext);
    const { userProfile, setUserProfile } = useAuthStore();


  const [formButtonDisabled, setFormButtonDisabled] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [imgLoad, setImgLoad] = useState<boolean>(false);
  const [imageLink, setImageLink] = useState<string>("");


  const getUserData = async () => {
    // setLoadingProfile(true);
    try {
      const res = await getUserProfile(); 

      if (res) {
        // console.log("USER PROFILE SUCCESS:::::::", res.user);
        setUserProfile(res.user);
      }
      Toast.show({
        type: "success",
        text1: "Authenticated!",
      });
      // setLoadingProfile(false);
    } catch (err: any) {
      console.log("USER PROFILE ERROR::::: ", err);
      Toast.show({
        type:'error',
        text1: "An error occurred",
        text2: err.message
      })
      // setLoadingProfile(false);
    }
  };

  const onSubmit = async () => {
    console.log("SENT!!!!::::::")
    const payload = {
      firstName: values.firstname,
      lastName: values.lastname,
      country: values.country,
      photoUrl: imageLink,
      email: userProfile.email,
      // phone: values.phone,
    };
    setLoading(true);
    try {
      const res = await updateProfile(payload);
      if (res) {
        console.log("PROFILE UPDATE SUCCESS::::::", res);
        Toast.show({
          type: "success",
          text1: "Updated"
        })
      }
      setLoading(false);
    } catch (err:any) {
      console.log("PROFILE UPDATE ERROR::::::", err);
      Toast.show({
        type: "error",
        text1: "An error occurred",
        text2: err.message
      })
      setLoading(false);
    }
  };

  const { values, errors, touched, handleBlur, handleChange, handleSubmit } =
    useFormik({
      initialValues: {
        firstname: userProfile.firstName,
        lastname: userProfile.lastName,
        country: userProfile.country,
        // phone: userProfile.phone ? userProfile.phone : "null",
      },
      validationSchema: profileSchema,
      onSubmit,
    });
 

  useEffect(() => {
    if (
      values.firstname !== "" &&
      values.lastname !== "" &&
      values.country !== "" &&
      imageLink !== "" &&
      !errors.firstname &&
      !errors.lastname &&
      !errors.country 
    ) {
      setFormButtonDisabled(true);
    } else if (loading === true) {
      setFormButtonDisabled(true);
    } else {
      setFormButtonDisabled(false);
    }
    console.log("values", values);
  }, [values, errors, loading]);

  useEffect(() => {
    getUserData();
    setImageLink(userProfile.photoUrl);
  }, [])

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
        <UploadAvatar imageLink={imageLink} setImageLink={setImageLink} loading={imgLoad} setLoading={setImgLoad} />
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
          id="country"
          value={values.country}
          onChangeText={handleChange("country")}
          error={errors.country as string}
          onBlur={handleBlur}
          touched={touched.country as boolean}
          label="Location"
          placeholder="United Kingdom"
          // containerStyle={{
          //   width: "48%",
          // }}
        />
        <Input
          id="email"
          value={userProfile.email}
          onBlur={handleBlur}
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
          title={loading ? "Saving" : "Save changes"}
          disabled={!formButtonDisabled}
          onPress={() => handleSubmit()}
          fullWidth={false}
          variant="primary"
          buttonStyle={{
            width: "48%",
            paddingHorizontal: 0,
          }}
          textStyle={{
            fontSize: 14
          }}
        />
        <Button
          title="Cancel"
          fullWidth={false}
          variant="outline"
          onPress={() => router.back()}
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
