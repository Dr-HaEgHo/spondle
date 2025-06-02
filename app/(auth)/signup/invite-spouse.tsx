import { s } from "@/assets/styles/auth/signup.styles";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { AntDesign } from "@expo/vector-icons";
import { router, Stack } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  TouchableWithoutFeedback,
  useColorScheme,
  View,
} from "react-native";
import { useAuthStore } from "@/store/auth";
import { inviteSpouse } from "@/constants/authService";
import { inviteFamilySchema } from "@/schemas";
import { useFormik } from "formik";
import Toast from "react-native-toast-message";
import { NotificationModal } from "@/components/ui/NotificationModal";

const InvviteSpouse = () => {
  const colorScheme = useColorScheme();

  const [formButtonDisabled, setFormButtonDisabled] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [member, setMember] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);

  const { setUserEmail, userProfile, familyId } = useAuthStore();

  const onSubmit = async () => {
    setLoading(true);
    if (familyId === null) return;
    // console.log("Registration Successful:", values);
    try {
      const newSpouse = {
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email.toLowerCase(),
      };

      const response = await inviteSpouse(newSpouse, familyId);
      console.log("INVITE SENT SUCCESFUL::::::", response.user.email);
      if (response) {
        Toast.show({
          type: "success", // 'success' | 'error' | 'info'
          text1: "Invite Sent",
        });
        setShowModal(true)
        // router.push("(auth)/signup/invite-family");
      }
      setLoading(false);
    } catch (error: any) {
      Toast.show({
        type: "error", // 'success' | 'error' | 'info'
        text1: error?.message,
      });
      console.error("INVITE SENT ERROR::::::", error);
      setLoading(false);
    }
  };

  const { values, errors, touched, handleBlur, handleChange, handleSubmit } =
    useFormik({
      initialValues: {
        firstName: "",
        lastName: "",
        email: "",
      },
      validationSchema: inviteFamilySchema,
      onSubmit,
    });

  useEffect(() => {
    if (
      values.email !== "" &&
      values.firstName !== "" &&
      values.lastName !== "" &&
      !errors.firstName &&
      !errors.lastName &&
      !errors.email &&
      loading === false
    ) {
      setFormButtonDisabled(true);
    } else if (loading === true) {
      setFormButtonDisabled(true);
    } else {
      setFormButtonDisabled(false);
    }
  }, [values, errors, loading]);

  return (
    <>
      <Stack.Screen
        options={{
          // headerShown: false,
          headerLeft: () => (
            <TouchableOpacity
              style={{
                marginLeft: 24,
                // position: "relative",
              }}
              onPress={() => router.back()}
            >
              <AntDesign name="arrowleft" size={24} color="black" />
            </TouchableOpacity>
          ),
          headerShadowVisible: false,
        }}
      />
      <View
        style={[
          s.safeContainer,
          { backgroundColor: colorScheme === "dark" ? "#ffffff" : "#ffffff" },
        ]}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
          keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}
        >
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <ScrollView
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              style={s.container}
            >
              {/* <TouchableOpacity
                style={{ marginBottom: 18 }}
                onPress={() => {
                  router.back();
                }}
              >
                <AntDesign name="arrowleft" size={24} color="black" />
              </TouchableOpacity> */}
              <View style={s.headContent}>
                <ThemedText style={s.headerText}>Invite spouse</ThemedText>
                <ThemedText style={s.subText}>
                  Invite your spouse to use ParentCo
                </ThemedText>
              </View>

              <View>
                <Input
                  id="firstName"
                  value={values.firstName}
                  onChangeText={handleChange("firstName")}
                  error={errors.firstName}
                  onBlur={handleBlur}
                  touched={touched.firstName}
                  label="First Name"
                  placeholder="Jossie"
                />
                <Input
                  id="lastName"
                  value={values.lastName}
                  onChangeText={handleChange("lastName")}
                  error={errors.lastName}
                  onBlur={handleBlur}
                  touched={touched.lastName}
                  label="Last Name"
                  placeholder="Joe"
                />
                <Input
                  id="email"
                  value={values.email}
                  onChangeText={handleChange("email")}
                  error={errors.email}
                  onBlur={handleBlur}
                  touched={touched.email}
                  label="Email Address"
                  placeholder="JossieJoe@gmail.com"
                />
              </View>

              <Button
                title={loading ? "Loading..." : "Invite Spouse"}
                disabled={loading || !formButtonDisabled}
                buttonStyle={{
                  marginTop: 24,
                  width: "100%",
                  alignSelf: "center",
                }}
                onPress={() => {
                  handleSubmit();
                }}
              />
              <Button
                title="Skip"
                variant="ghost"
                buttonStyle={{
                  width: "100%",
                  alignSelf: "center",
                }}
                onPress={() => {
                  router.push("/(auth)/welcome");;
                }}
              />
            </ScrollView>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
      </View>
      <NotificationModal
        title="Allow Push Notification"
        subtitle="Enable Push Notification"
        image={
          <Image
            source={require("@/assets/images/bell.png")}
            style={{ width: 65, height: 65, marginBottom: 24 }}
            width={65}
            height={65}
            resizeMode="contain"
          />
        }
        visible={showModal}
        onClose={() => setShowModal(false)}
        onEnable={() => {
          setShowModal(false);
          // handle permission logic here
        }}
      >
        <View style={{ flexDirection: "column" }}>
          <Button
            title="Allow Notification"
            buttonStyle={{
              marginTop: 12,
              width: "100%",
              alignSelf: "center",
            }}
            onPress={() => {
              // router.push("/(auth)/signup/interest-topic");
              setShowModal(false);
              setShowCalendar(true);
            }}
          />
          <Button
            title="Maybe Later"
            variant="ghost"
            buttonStyle={{
              width: "100%",
              alignSelf: "center",
            }}
            onPress={() => {
              setShowModal(false);
              setShowCalendar(true);
              // router.push("/(auth)/signup/interest-topic");
            }}
          />
        </View>
      </NotificationModal>

      <NotificationModal
        title="Sync Calendar"
        subtitle="Sync parentCo with your phone calendar"
        image={
          <Image
            source={require("@/assets/images/calendar.png")}
            style={{ width: 65, height: 65, marginBottom: 24 }}
            width={65}
            height={65}
            resizeMode="contain"
          />
        }
        visible={showCalendar}
        onClose={() => setShowCalendar(false)}
        onEnable={() => {
          setShowCalendar(false);
          // handle permission logic here
        }}
      >
        <View style={{ flexDirection: "column" }}>
          <Button
            title="Sync Calendar"
            buttonStyle={{
              marginTop: 10,
              width: "100%",
              alignSelf: "center",
            }}
            onPress={() => {
              setShowCalendar(false);
              router.push("/(auth)/welcome");
            }}
          />
          <Button
            title="Maybe Later"
            variant="ghost"
            buttonStyle={{
              width: "100%",
              alignSelf: "center",
            }}
            onPress={() => {
              setShowCalendar(false);
              router.push("/(auth)/welcome");
            }}
          />
        </View>
      </NotificationModal>
    </>
  );
};

export default InvviteSpouse;
