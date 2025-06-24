import { s } from "@/assets/styles/auth/signup.styles";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { AntDesign } from "@expo/vector-icons";
import { router, Stack } from "expo-router";
import { useEffect, useState } from "react";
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
import { useAuthStore } from "@/store/auth";
import Toast from "react-native-toast-message";
import { updatePassword } from "@/constants/authService";
import { resetPasswordSchema } from "@/schemas";
import { useFormik } from "formik";

const NewPassword = () => {
  const colorScheme = useColorScheme();

  const [formButtonDisabled, setFormButtonDisabled] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [token, setToken] = useState<string>("");
  // const [userEmail, setUserEmail] = useState<string | null>(null);

  const { userId, login, setUserEmail } = useAuthStore();

  const onSubmit = async () => {
    setLoading(true);
    // console.log("Registration Successful:", values);
    try {
      const query = {
        userId: userId,
        password: values.password,
      };

      const response = await updatePassword(query);
      console.log("Reset Successful:", response);
      if (response) {
        const username = response.user;

        login(username.email, response.user);
        router.replace("/(auth)/forgot-password/reset-successful");
        Toast.show({
          type: "success", // 'success' | 'error' | 'info'
          text1: "Password Reset Successful",
          // text2: error.toString(),
        });
      }
      // router.push("/(auth)/confirm-email");
      setLoading(false);
    } catch (error: any) {
      setLoading(false);
      console.error("Error registering user:", error);

      Toast.show({
        type: "error", // 'success' | 'error' | 'info'
        text1: "OOPS!, An Error Occured",
        text2: error.toString(),
      });
      if (error.toString() === "Error: Email address is not verified") {
        router.push("/(auth)/confirm-email");
      }
    }
  };

  const { values, errors, touched, handleBlur, handleChange, handleSubmit } =
    useFormik({
      initialValues: {
        password: "",
        confirmPassword: "",
      },
      validationSchema: resetPasswordSchema,
      onSubmit,
    });

  useEffect(() => {
    if (
      values.password !== "" &&
      values.confirmPassword !== "" &&
      !errors.password &&
      !errors.confirmPassword &&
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
          headerShadowVisible: false,
        }}
      />
      <SafeAreaView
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
            <ScrollView  showsVerticalScrollIndicator={false} showsHorizontalScrollIndicator={false} style={s.container}>
              <View style={s.headContent}>
                <ThemedText style={s.headerText}>Create new password</ThemedText>
                <ThemedText style={s.subText}>
                  Enter your new password
                </ThemedText>
              </View>

              <View>
                <PasswordInput
                  id="password"
                  value={values.password}
                  onChangeText={handleChange("password")}
                  touched={touched.password as boolean}
                  error={errors.password}
                  onBlur={handleBlur}
                  label="New Password"
                  placeholder="**********"
                />
                <PasswordInput
                  id="confirmPassword"
                  value={values.confirmPassword}
                  onChangeText={handleChange("confirmPassword")}
                  touched={touched.confirmPassword as boolean}
                  error={errors.confirmPassword}
                  onBlur={handleBlur}
                  label="Confirm New Password"
                  placeholder="**********"
                />
              </View> 

              <Button
                title={loading ? "Loading..." : "Proceed"}
                disabled={loading || !formButtonDisabled}
                onPress={() => handleSubmit()}
                buttonStyle={{
                  marginTop: 24,
                  width: "100%",
                  alignSelf: "center",
                }}
                //
              />
            </ScrollView>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </>
  );
};

export default NewPassword;
