import { s } from "@/assets/styles/auth/signup.styles";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { router, Stack } from "expo-router";
import { useEffect, useState } from "react";
import {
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
import { Formik, useFormik } from "formik";
import { signupSchema } from "@/schemas";
import { Dropdown } from "@/components/ui/DropDownInput";
import { ageRange, countries } from "@/constants/data";
import { registerUser } from "@/constants/authService";
import * as SecureStore from "expo-secure-store";
import { useAuthStore } from "@/store/auth";
import Toast from "react-native-toast-message";

const Signup = () => {
  const colorScheme = useColorScheme();

  const [formButtonDisabled, setFormButtonDisabled] = useState<boolean>(false);
  const [nextButtonDisabled, setNextButtonDisabled] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [userEmailScoped, setUserEmailScoped] = useState<string | null>(null);
  const [filledFirst, setFilledFirst] = useState<boolean>(false);

  const { setUserEmail, setUserProfile } = useAuthStore();

  const onSubmit = async () => {
    setLoading(true);
    // console.log("Registration Successful:", values);
    try {
      const newUser = {
        firstName: values.firstname,
        lastName: values.lastname,
        email: values.email.toLowerCase(),
        country: values.location,
        // range: values.age,
        password: values.password,
      };

      console.log("the data response");
      const response = await registerUser(newUser);
      const email = response.user.email;
      email && setUserEmail(email);
      router.push("/(auth)/confirm-email");
      console.log("THE USER PROFILE FROM SIGNUP::::::", response);
      setLoading(false);
    } catch (error: any) {
      setLoading(false);
      Toast.show({
        type: "error",
        text1: "An error Occured",
        text2: error.message
      }) 
      console.error("REGISTER ERROR::::::", error.message);
    }
  };

  const { values, errors, touched, handleBlur, handleChange, handleSubmit } =
    useFormik({
      initialValues: {
        firstname: "",
        lastname: "",
        email: "",
        location: "",
        // age: "",
        password: "",
      },
      validationSchema: signupSchema,
      onSubmit,
    });

  useEffect(() => {
    if (
      values.firstname !== "" &&
      values.lastname !== "" &&
      values.email !== "" &&
      values.password !== "" &&
      !errors.firstname &&
      !errors.lastname &&
      !errors.email &&
      !errors.password 
    ) {
      setNextButtonDisabled(true);
    } else if (loading === true) {
      setNextButtonDisabled(true);
    } else {
      setNextButtonDisabled(false);
    }
    console.log("values", values)
  }, [values, errors, loading]);


  useEffect(() => {
    if (
      values.firstname !== "" &&
      values.lastname !== "" &&
      values.email !== "" &&
      values.location !== "" &&
      // values.age !== "" &&
      values.password !== "" &&
      !errors.firstname &&
      !errors.lastname &&
      !errors.email &&
      !errors.location &&
      // !errors.age &&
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

  const getData = async () => {
    const email = await SecureStore.getItemAsync("user-email");
    setUserEmailScoped(email);
  };

  // Get the email if it had been registered before
  useEffect(() => {
    getData();
  }, []);

  // Route to the verify page if any email is found in the secure store
  useEffect(() => {
    if (userEmailScoped === null) {
      return;
    } else {
      router.push("/(auth)/confirm-email");
    }
  }, [userEmailScoped]);

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: false,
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
            <View>
              <View style={s.headContent}>
                <ThemedText style={s.headerText}>
                  Let's get you started
                </ThemedText>
                <ThemedText style={s.subText}>
                  We’ll only take a few moment of your time.
                </ThemedText>
              </View>
              <ScrollView  showsVerticalScrollIndicator={false} showsHorizontalScrollIndicator={false} style={s.container}>
                {/* <Formik
                initialValues={{
                  firstname: "",
                  lastname: "",
                  email: "",
                  location: "",
                  age: "",
                  password: "",
                }}
                onSubmit={(values) => console.log(values)}
              >
                {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => ( */}
                <View>
                  {filledFirst === false && (
                    <View>
                      <Input
                        id="firstname"
                        value={values.firstname}
                        onChangeText={handleChange("firstname")}
                        error={errors.firstname}
                        onBlur={handleBlur("firstname")}
                        touched={touched.firstname}
                        label="First Name"
                        placeholder="Jossie"
                      />
                      <Input
                        id="lastname"
                        value={values.lastname}
                        onChangeText={handleChange("lastname")}
                        error={errors.lastname}
                        onBlur={handleBlur}
                        touched={touched.lastname}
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
                      <PasswordInput
                        id="password"
                        value={values.password}
                        onChangeText={handleChange("password")}
                        touched={touched.password as boolean}
                        error={errors.password}
                        onBlur={handleBlur}
                        label="Password"
                        placeholder="......"
                      />
                    </View>
                  )}
                  {filledFirst === true && (
                    <View>
                      <Dropdown
                        label="Location"
                        options={countries}
                        value={values.location}
                        onSelect={handleChange("location")}
                        placeholder="United States"
                        error={errors.location}
                      />
                      {/* <Dropdown
                        label="Age"
                        options={ageRange}
                        value={values.age}
                        onSelect={handleChange("age")}
                        placeholder="25-34"
                        error={errors.age}
                      /> */}
                    </View>
                  )}
                  {/* <Input
                  id="location"
                  value={values.location}
                  onChangeText={handleChange("location")}
                  error={errors.location}
                  onBlur={handleBlur}
                  touched={touched.location}
                  label="Location"
                  placeholder="United Kingdom"
                /> */}
                  {/* <Input
                  id="age"
                  value={values.location}
                  onChangeText={handleChange("age")}
                  error={errors.location}
                  onBlur={handleBlur}
                  touched={touched.location}
                  label="Age"
                  placeholder="35"
                /> */}
                </View>
                {/* )}
              </Formik> */}

                { filledFirst === false && (
                  <Button
                    title={loading ? "loading..." : "Next"}
                    disabled={loading || !nextButtonDisabled}
                    buttonStyle={{
                      marginTop: 24,
                      width: "100%",
                      alignSelf: "center",
                    }}
                    onPress={() => setFilledFirst(true)}
                  />
                )}
                { filledFirst === true && (
                  <Button
                    title={loading ? "loading..." : "Sign up"}
                    disabled={loading || !formButtonDisabled}
                    buttonStyle={{
                      marginTop: 24,
                      width: "100%",
                      alignSelf: "center",
                    }}
                    onPress={() => handleSubmit()}
                  />
                )}
                
                { filledFirst === true && (
                  <Button
                    title={"Go Back"}
                    variant="ghost"
                    buttonStyle={{
                      // marginTop: 24,
                      width: "100%",
                      alignSelf: "center",
                    }}
                    onPress={() => setFilledFirst(false)}
                  />
                )}

                <View style={s.cta}>
                  <ThemedText style={s.question}>
                    Already have an account?
                  </ThemedText>
                  <TouchableOpacity
                    onPress={() => {
                      router.replace("/(auth)/signin/login");
                    }}
                  >
                    <ThemedText style={s.ctaText}>Sign In</ThemedText>
                  </TouchableOpacity>
                </View>
              </ScrollView>
            </View>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </>
  );
};

export default Signup;
