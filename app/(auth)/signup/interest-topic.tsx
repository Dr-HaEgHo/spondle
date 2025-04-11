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
import { FileUploadInput } from "@/components/ui/FileUploadInput";
import { CheckInput } from "@/components/ui/CheckInput";
import { topics } from "@/constants/data";

const InterestTopic = () => {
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
              <TouchableOpacity
                style={{ marginBottom: 18 }}
                onPress={() => {
                  router.back();
                }}
              >
                <AntDesign name="arrowleft" size={24} color="black" />
              </TouchableOpacity>
              <View style={s.headContent}>
                <ThemedText style={s.headerText}>
                  Select Topic of interest
                </ThemedText>
                <ThemedText style={s.subText}>
                  Select Topics you’ll like to see on parentCo
                </ThemedText>
              </View>

              <View style={{gap:28}}>
                {topics &&
                  topics.map((item: string, idx: number) => (
                    <CheckInput
                      key={idx}
                      label={item}
                      // onToggle={() => {}}
                    />
                  ))}
              </View>

              <Button
                title="Continue"
                buttonStyle={{
                  marginTop: 24,
                  width: "100%",
                  alignSelf: "center",
                }}
                onPress={() => {
                  router.push("/(auth)/signup/invite-spouse");
                }}
              />
            </ScrollView>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </>
  );
};

export default InterestTopic;
