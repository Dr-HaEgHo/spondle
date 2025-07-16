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
import { FileUploadInput } from "@/components/ui/FileUploadInput";
import { useAuthStore } from "@/store/auth";
import { useFormik } from "formik";
import { familyNameSchema } from "@/schemas";

const FamilyProfile = () => {
  const colorScheme = useColorScheme();
  const { setup, setFamilyName } = useAuthStore();

  const [isDisabled, setIsDisabled] = useState<boolean>(false);
  const [ loading, setLoading ] = useState<boolean>(false);
  const [ imageLink, setImageLink ] = useState<string>("")
  // const [name, setName] = useState<string>("");

  // const handleContinue = (value: string) => {
  //   setFamilyName(value);
  //   router.push("/(auth)/signup/family-profile");
  // };

  const onSubmit = async () => {
    setFamilyName(values.name);
    router.push("/(auth)/signup/interest-topic");
  };

  const { values, errors, touched, handleBlur, handleChange, handleSubmit } =
    useFormik({
      initialValues: {
        name: "",
      },
      validationSchema: familyNameSchema, 
      onSubmit,
    });

  useEffect(() => {
    if (values.name !== "" && !errors.name) {
      setIsDisabled(true);
    } else {
      setIsDisabled(false);
    }
  }, [values, errors]);

  useEffect(() => {
    if (values.name === "") {
      setIsDisabled(true);
    } else {
      setIsDisabled(false);
    }
  }, [values]);
 
  return (
    <>
      <Stack.Screen
        options={{
          // headerShown: false,
          headerShadowVisible: false,
          headerLeft: () => (
            <TouchableOpacity
              style={{
                marginLeft: 24,
                position: "relative",
              }}
              onPress={() => router.push('/(auth)/signup/family-type')}
            >
              <AntDesign name="arrowleft" size={24} color="black" />
            </TouchableOpacity>
          ),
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
            <ScrollView  showsVerticalScrollIndicator={false} showsHorizontalScrollIndicator={false} style={s.container}>
              {/* <TouchableOpacity
                style={{ marginBottom: 18 }}
                onPress={() => {
                  router.back();
                }}
              >
                <AntDesign name="arrowleft" size={24} color="black" />
              </TouchableOpacity> */}
              <View style={s.headContent}>
                <ThemedText style={s.headerText}>
                  Create your household profile
                </ThemedText>
                <ThemedText style={s.subText}>
                  Fill details to create a profile for your household
                </ThemedText>
              </View>

              <View>
                <FileUploadInput
                  label="Upload Profile Picture"
                  loading={loading}
                  setLoading={setLoading}
                  setImageLink={setImageLink}
                  onFileSelect={(file) => console.log("Selected file:", file)}
                />
                <Input
                  id="name"
                  value={values.name}
                  onChangeText={handleChange("name")}
                  error={errors.name}
                  onBlur={handleBlur}
                  touched={touched.name}
                  label="Household Name"
                  placeholder="The Joes"
                />
              </View>

              <Button
                title="Continue"
                disabled={isDisabled}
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
      </View>
    </>
  );
};

export default FamilyProfile;
