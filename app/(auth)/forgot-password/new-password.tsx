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


const NewPassword = () => {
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
                  Welcome Back
                </ThemedText>
                <ThemedText style={s.subText}>
                  We're glad to have you back
                </ThemedText>
              </View>

              <View>
                <PasswordInput label="New Password" placeholder="*************" />
                <PasswordInput label="Confirm New Password" placeholder="*************" />
              </View>

              <Button title="Proceed" buttonStyle={{
                marginTop:24,
                width: "100%",
                alignSelf: "center"
              }}
              onPress={() => {
                router.push("/(auth)/forgot-password/reset-successful")
              }}
              />


            </ScrollView>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </>
  );
};

export default NewPassword;