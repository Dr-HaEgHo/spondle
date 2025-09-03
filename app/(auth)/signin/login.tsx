import { s } from "@/assets/styles/auth/signup.styles";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { router, Stack } from "expo-router";
import { useContext, useEffect, useState } from "react";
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
import { useFormik } from "formik";
import { loginSchema } from "@/schemas";
import { getUserProfile, loginUser } from "@/constants/authService";
import { useAuthStore } from "@/store/auth";
import Toast from "react-native-toast-message";
import { GlobalContext } from "@/context/context";
import * as SecureStore from "expo-secure-store";
import { loginWithAuth0 } from "@/lib/auth";
import { useAuth } from "@/hooks/useAuth";
// import { nativeGoogleLogin } from "@/lib/auth";

const Login = () => {
  const colorScheme = useColorScheme();

  const { setLoadingProfile, loadingProfile } = useContext(GlobalContext);
  const [formButtonDisabled, setFormButtonDisabled] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [token, setToken] = useState<string>("");
  // const [userEmail, setUserEmail] = useState<string | null>(null);

  const { login, setUserEmail, setUserProfile, setIsReady } = useAuthStore();
  const { loginWithApple, loginWithGoogle } = useAuth();

  const getUserData = async () => {
    setLoadingProfile(true);
    try {
      const res = await getUserProfile();

      if (res) {
        console.log("USER PROFILE SUCCESS:::::::", res);
        setUserProfile(res.user);
      }
      // Toast.show({
      //   type: "success",
      //   text1: "Authenticated!",
      // });
      setLoadingProfile(false);
      setIsReady(true);
    } catch (err) {
      console.log("USER PROFILE ERROR::::: ", err);
      setLoadingProfile(false);
    }
  };

  const onSubmit = async () => {
    setLoading(true);
    setUserEmail(values.email);
    // console.log("Registration Successful:", values);
    try {
      const newUser = {
        email: values.email.toLowerCase(),
        password: values.password,
      };

      const response = await loginUser(newUser);
      console.log("Login Successful::::::", response.user);
      if (response) {
        const user = response.user;

        login(user.email, response.user);
        getUserData();

        SecureStore.setItem("spondled", "true");
        // router.replace("/(dashboard)/home/home");
        // Toast.show({
        //   type: "success", // 'success' | 'error' | 'info'
        //   text1: "Login Successful",
        //   // text2: error.toString(),
        // });
      }
      // router.push("/(auth)/confirm-email");
      setLoading(false);
    } catch (error: any) {
      setLoading(false);
      console.error("LOGIN ERROR::::::", error);

      Toast.show({
        type: "error", // 'success' | 'error' | 'info'
        text1: "OOPS!, An Error Occured",
        text2: error.message,
      });
      if (error.toString() === "Error: Email address is not verified") {
        router.push("/(auth)/confirm-email");
      }
    }
  };

  const { values, errors, touched, handleBlur, handleChange, handleSubmit } =
    useFormik({
      initialValues: {
        email: "",
        password: "",
      },
      validationSchema: loginSchema,
      onSubmit,
    });

  useEffect(() => {
    if (
      values.email !== "" &&
      values.password !== "" &&
      !errors.email &&
      !errors.password &&
      loading === false
    ) {
      setFormButtonDisabled(true);
    } else if (loading === true) {
      setFormButtonDisabled(true);
    } else {
      setFormButtonDisabled(false);
    }
  }, [values, errors, loading]);

  useEffect(() => {
    getUserData();
    setIsReady(true);
  }, []);

  return (
    <>
      <Stack.Screen
        options={{
          // headerShown: false,
          headerShadowVisible: false,
        }}
      />
      <View
        style={[
          s.safeContainer,
          {
            backgroundColor: colorScheme === "dark" ? "#ffffff" : "#ffffff",
            paddingVertical: 0,
          },
        ]}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
          keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}
        >
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View>
              <View style={s.headContent}>
                <ThemedText style={s.headerText}>Log in to Spondle</ThemedText>
                <ThemedText style={s.subText}>
                  Enter your existing details below
                </ThemedText>
              </View>
              <ScrollView
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}
                style={s.container}
              >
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
                  <PasswordInput
                    id="password"
                    value={values.password}
                    onChangeText={handleChange("password")}
                    touched={touched.password as boolean}
                    error={errors.password}
                    onBlur={handleBlur}
                    label="Password"
                    placeholder="********"
                  />
                  <TouchableOpacity
                    onPress={() =>
                      router.push("/(auth)/forgot-password/reset-password")
                    }
                  >
                    <ThemedText style={s.forgotPwd}>
                      Forgot Password?
                    </ThemedText>
                  </TouchableOpacity>
                </View>

                <Button
                  title={loading || loadingProfile ? "Loading..." : "Sign in"}
                  disabled={loading || loadingProfile || !formButtonDisabled}
                  onPress={() => handleSubmit()}
                  buttonStyle={{
                    marginTop: 24,
                    width: "100%",
                    alignSelf: "center",
                  }}
                  textStyle={{
                    fontSize: 14,
                  }}
                  //
                />

                <View style={s.orLine}>
                  <View style={s.line} />
                  <ThemedText style={s.or}>or sign in with</ThemedText>
                  <View style={s.line} />
                </View>

                <View style={{ flexDirection: "row", gap: 16 }}>
                  <Button
                    title="Google"
                    variant="outline"
                    onPress={() => {
                      // nativeGoogleLogin();
                      loginWithAuth0();
                      // loginWithGoogle();
                    }}
                    buttonStyle={{
                      paddingVertical: 12,
                      borderRadius: 50,
                      // width: "100%",
                    }}
                    textStyle={{
                      fontWeight: 500,
                      fontSize: 14,
                    }}
                    iconFront={
                      <Image
                        source={require("@/assets/images/google.png")}
                        alt=""
                        width={24}
                        height={24}
                      />
                    }
                  />
                  <Button
                    title="Apple"
                    variant="outline"
                    onPress={() => {
                      console.log("Apple signed in");
                      // loginWithApple();
                    }}
                    buttonStyle={{
                      paddingVertical: 12,
                      borderRadius: 50,
                      // width: "100%",
                    }}
                    textStyle={{
                      fontWeight: 500,
                      fontSize: 14,
                    }}
                    iconFront={
                      <Image
                        source={require("@/assets/images/apple.png")}
                        alt=""
                        width={24}
                        height={24}
                      />
                    }
                  />
                </View>

                <View style={s.cta}>
                  <ThemedText style={s.question}>New to Spondle?</ThemedText>
                  <TouchableOpacity
                    onPress={() => {
                      router.replace("/(auth)/signup/signup");
                    }}
                  >
                    <ThemedText style={s.ctaText}>Sign up</ThemedText>
                  </TouchableOpacity>
                </View>
                <View
                  style={{
                    height: 100,
                  }}
                ></View>
              </ScrollView>
            </View>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
      </View>
    </>
  );
};

export default Login;
