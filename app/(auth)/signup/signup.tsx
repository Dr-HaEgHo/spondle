import { s } from "@/assets/styles/auth/signup.styles";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { router, Stack } from "expo-router";
import React from "react";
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

const Signup = () => {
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
                  Let's get you started
                </ThemedText>
                <ThemedText style={s.subText}>
                  We’ll only take a few moment of your time.
                </ThemedText>
              </View>

              <View>
                <Input label="Full Name" placeholder="Jossie Joe" />
                <Input label="Email Address" placeholder="JossieJoe@gmail.com" />
                <Input label="Location" placeholder="Birmingham, United Kingdom" />
                <Input label="Age" placeholder="35" />
                <PasswordInput label="Password" placeholder="......" />
              </View>

              <Button title="Sign up" buttonStyle={{
                marginTop:24,
                width: "100%",
                alignSelf: "center"
              }}
              onPress={() => {
                router.push('/(auth)/signup/family-type')
              }}
              />

              <View style={s.cta}>
                <ThemedText style={s.question}>Already have an account?</ThemedText>
                <TouchableOpacity onPress={() => {router.replace('/(auth)/signin/login')}}>
                <ThemedText style={s.ctaText}>Sign In</ThemedText>

                </TouchableOpacity>
              </View>

            </ScrollView>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </>
  );
};

export default Signup;
