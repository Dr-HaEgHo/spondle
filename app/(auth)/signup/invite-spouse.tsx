import { s } from "@/assets/styles/auth/signup.styles";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { PasswordInput } from "@/components/ui/PasswordInput";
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
import { SafeAreaView } from "react-native-safe-area-context";
import { Icon } from "@iconify/react";
import { FileUploadInput } from "@/components/ui/FileUploadInput";
import { useAuthStore } from "@/store/auth";
import { forgotPassword } from "@/constants/authService";
import { emailSchema } from "@/schemas";
import { useFormik } from "formik";
import Toast from "react-native-toast-message";

const InvviteSpouse = () => {
  const colorScheme = useColorScheme();

  const [formButtonDisabled, setFormButtonDisabled] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  // const [userEmail, setUserEmail] = useState<string | null>(null);

  const { setUserEmail } = useAuthStore();

  // const  { login } = useAuthStore()

  const onSubmit = async () => {
    setLoading(true);
    // console.log("Registration Successful:", values);
    try {
      const newUser = {
        email: values.email.toLowerCase(),
      };

      const response = await forgotPassword(newUser);
      console.log("Invite Sent, Successful:", response.user.email);
      if (response) {
        // setUserEmail(response.user.email)
        Toast.show({
          type: "Success", // 'success' | 'error' | 'info'
          text1: "Invite Sent",
          // text2: error.toString(),
        });
        router.push("/(auth)/forgot-password/confirm-email");
      }
      setLoading(false);
    } catch (error: any) {
      Toast.show({
        type: "error", // 'success' | 'error' | 'info'
        text1: "An Error Occured",
        text2: error.toString(),
      });
      setLoading(false);
      console.error("Error registering user:", error.msg);
    }
  };

  const { values, errors, touched, handleBlur, handleChange, handleSubmit } =
    useFormik({
      initialValues: {
        email: "",
      },
      validationSchema: emailSchema,
      onSubmit,
    });

  useEffect(() => {
    if (values.email !== "" && !errors.email && loading === false) {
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
              onPress={() => router.push('/(auth)/signup/interest-topic')}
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
                onPress={() => {}}
              />
              <Button
                title="Skip"
                variant="ghost"
                buttonStyle={{
                  width: "100%",
                  alignSelf: "center",
                }}
                onPress={() => {
                  router.push("/(auth)/signup/invite-family");
                }}
              />
            </ScrollView>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
      </View>
    </>
  );
};

export default InvviteSpouse;
