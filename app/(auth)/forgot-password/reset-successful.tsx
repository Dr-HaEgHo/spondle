import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/ui/Button";
import { Colors } from "@/constants/Colors";
import { router, Stack } from "expo-router";
import React from "react";
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  useColorScheme,
  View,
} from "react-native";
import { TouchableWithoutFeedback } from "react-native-gesture-handler";

const ResetSuccessful = () => {
  const colorScheme = useColorScheme();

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
          w.safeContainer,
          { backgroundColor: colorScheme === "dark" ? "#ffffff" : "#ffffff" },
        ]}
      >
        <ScrollView  showsVerticalScrollIndicator={false} showsHorizontalScrollIndicator={false}
          style={w.scroll}
          contentContainerStyle={{
            justifyContent: "center",
          }}
        >
          <View style={w.headContent}>
            <ThemedText style={w.headerText}>Password reset successfully</ThemedText>
            <ThemedText style={w.subText}>
            You’ve successfully created a new password
            </ThemedText>
          </View>
          <View style={{}}>
            <Button
              title="Sign in"
              buttonStyle={{
                marginTop: 10,
                width: "100%",
                alignSelf: "center",
              }}
              onPress={() => {
                router.replace("/(auth)/signin/login");
              }}
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
};

export default ResetSuccessful;

const w = StyleSheet.create({
  safeContainer: {
    display: "flex",
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: "center",
  },
  scroll: {
    paddingHorizontal: 24,
    // backgroundColor: "#ff7200"
  },
  headContent: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
    marginTop: 222,
    marginBottom: 24,
    alignItems: "center",
  },
  headerText: {
    color: "black",
    fontSize: 22,
    fontWeight: 600,
    lineHeight: 22,
  },
  subText: {
    color: Colors["light"].text,
    fontSize: 16,
    fontWeight: 500,
    lineHeight: 16,
    textAlign: "center",
    width: "80%"
  },
});
