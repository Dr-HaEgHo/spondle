import { s } from "@/assets/styles/auth/signup.styles";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { AntDesign } from "@expo/vector-icons";
import { router, Stack } from "expo-router";
import React from "react";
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
import { PinInput } from "@/components/ui/PinInput";
import { Colors } from "@/constants/Colors";

const ConfirmEmail = () => {
  const colorScheme = useColorScheme();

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
            <ScrollView style={s.container}>
              <View style={s.headContent}>
                <ThemedText style={s.headerText}>
                  Confirm Email Address
                </ThemedText>
                <View style={{flexDirection: "row", gap:1}}>
                  <ThemedText style={[s.subText]}>
                    A code has been sent to
                  </ThemedText>
                  <TouchableOpacity>
                    <ThemedText style={[s.subText, { color: Colors["light"].primary}]}>
                      Jojoe@gmail.com
                    </ThemedText>
                  </TouchableOpacity>
                </View>
              </View>

              <View>
                <PinInput

                />
              </View>

              <Button
                title="Proceed"
                buttonStyle={{
                  marginTop: 24,
                  width: "100%",
                  alignSelf: "center",
                }}
                onPress={() => {
                  router.push("/(auth)/forgot-password/new-password");
                }}
              />

              <View>
                <ThemedText style={{
                  fontSize: 16,
                  fontWeight: 500,
                  color: "#353535",
                  textAlign: "center",
                  marginTop: 20
                }}>
                  Didn't receive code?
                </ThemedText>
                  <Button
                  variant="ghost"
                    title="Resend Code"
                    buttonStyle={{
                      marginTop: 14,
                      width: "100%",
                      alignSelf: "center",
                    }}
                    onPress={() => {
                    }}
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
