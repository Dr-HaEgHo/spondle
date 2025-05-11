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
import { emailSchema } from "@/schemas";
import { forgotPassword } from "@/constants/authService";
import { useFormik } from "formik";
import { useAuthStore } from "@/store/auth";
import Toast from "react-native-toast-message";

const ResetPassword = () => {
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
      console.log("OTP SEND, Successful:", response.user.email);
      if (response) {
        // setUserEmail(response.user.email)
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
                <ThemedText style={s.headerText}>Reset Password</ThemedText>
                <ThemedText style={s.subText}>
                  Enter your email address to reset password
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
                title={loading ? "Loading..." : "Submit Email"}
                disabled={loading || !formButtonDisabled}
                buttonStyle={{
                  marginTop: 24,
                  width: "100%",
                  alignSelf: "center",
                }}
                onPress={() => handleSubmit()}
              />
            </ScrollView>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </>
  );
};

export default ResetPassword;
