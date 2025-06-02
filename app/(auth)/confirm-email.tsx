import { s } from "@/assets/styles/auth/signup.styles";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/ui/Button";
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
import { PinInput } from "@/components/ui/PinInput";
import { Colors } from "@/constants/Colors";
import * as SecureStore from "expo-secure-store";
import { resendOtp, verifyOtp } from "@/constants/authService";
import Toast from "react-native-toast-message";
import { useAuthStore } from "@/store/auth";

const ConfirmEmail = () => {
  const colorScheme = useColorScheme();
  // const [userEmail, setUserEmail] = useState<string | null>(null);
  const [disabled, setDisabled] = useState<boolean>(false);
  const [pin, setPin] = useState<string | null>(null);
  const [loadingResendOtp, setLoadingResendOtp] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingEmail, setLoadingEmail] = useState<boolean>(false);
  const [ isVerified, setIsVerified ] = useState<string>("false")
  // const userEmail = SecureStore.getItemAsync('user-email');

  const { setId, userEmail, setFamilyId } = useAuthStore.getState();

  const deleteData = async () => {
    // await SecureStore.deleteItemAsync("user-email");
    // setUserEmail(null);

    router.replace("/(auth)/signup/signup");
  };
 
  const resendCode = async () => {
    setLoadingResendOtp(true);
    // console.log(userEmail)
    if (userEmail === null) {
      return;
    }
    try {
      const response = await resendOtp({ email: userEmail });
      if (response) {
        Toast.show({
          type: "success", // 'success' | 'error' | 'info'
          text1: "OTP Sent!",
          text2: "please check your email",
        });
      }
      setLoadingResendOtp(false);
      console.log("response go resend: ", response);
    } catch (error) {
      setLoadingResendOtp(false);
      Toast.show({
        type: "error", // 'success' | 'error' | 'info'
        text1: "OOPS! An Error Occured",
        text2: "please try again",
      });
      console.log("AxiosError", error);
    }
  };

  const verifyMail = async () => {
    setLoading(true);
    if (userEmail === "" || pin === null || pin.length < 4) {
      return;
    }

    console.log("this is the code and email: ", `${pin} :::::: ${userEmail.toLowerCase()} `)

    const data = {
      code: parseInt(pin), 
      email: userEmail.toLowerCase(),
    }
    
    try {
      const response = await verifyOtp(data);
      
      if (response) {
        Toast.show({
          type: "success", // 'success' | 'error' | 'info'
          text1: "Email Verified!",
          // text2: 'please try again',
        });
        
        console.log("AXOIS SUCCESS:::::", response)
        // await SecureStore.setItemAsync("verified", "true")
        await SecureStore.setItemAsync("userId", response?.userId)
        setId(response?.userId)
        setFamilyId(response?.familyId);
        setLoading(false);
        router.push("/(auth)/email-verified");
      }
    } catch (error) {
      setLoading(false);
      Toast.show({
        type: "success", // 'success' | 'error' | 'info'
        text1: "OOPS!, An Error Occured",
        text2: "please try again",
      });
      console.log("AXIOS ERROR::::", error)
    } 
  };

  useEffect(() => {
    console.log("this is the  pin oh: ", pin);
    if (pin === null || pin.length < 4) {
      setDisabled(true);
    } else {
      setDisabled(false);
    }
  }, [pin]); 

  return (
    <>
      {}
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
                <ThemedText style={s.headerText}>
                  Confirm email address 
                </ThemedText>
                <View style={{ flexDirection: "row", gap: 1 }}>
                  <ThemedText style={[s.subText]}>
                    A code has been sent to{" "}
                  </ThemedText>
                  {loadingEmail ? (
                    <ThemedText style={{ textAlign: "center", marginTop: 20 }}>
                      Fetching email...
                    </ThemedText>
                  ) : (
                    <TouchableOpacity onPress={deleteData}>
                      <ThemedText
                        style={[s.subText, { color: Colors["light"].primary }]}
                      >
                        {userEmail ?? "No email found"}
                      </ThemedText>
                    </TouchableOpacity>
                  )}
                </View>
              </View>

              <View>
                <PinInput pin={pin} setPin={setPin} />
              </View>

              <Button
                disabled={disabled || loading}
                title={loading ? "Loading..." : "Proceed"}
                buttonStyle={{
                  marginTop: 24,
                  width: "100%",
                  alignSelf: "center",
                }}
                onPress={verifyMail}
              />

              <View>
                <ThemedText
                  style={{
                    fontSize: 16,
                    fontWeight: 500,
                    color: "#353535",
                    textAlign: "center",
                    marginTop: 20,
                  }} 
                >
                  Didn't receive code?
                </ThemedText>
                <Button
                  variant="ghost"
                  title={loadingResendOtp === true ? "loading..." : "Resend Code"}
                  buttonStyle={{
                    marginTop: 14,
                    width: "100%",
                    alignSelf: "center",
                  }}
                  onPress={resendCode}
                />
              </View>
            </ScrollView>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </>
  );
};

export default ConfirmEmail;
