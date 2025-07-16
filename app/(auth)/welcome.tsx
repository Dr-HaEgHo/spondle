import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/ui/Button";
import { Colors } from "@/constants/Colors";
import { router, Stack } from "expo-router";
import React, { useEffect } from "react";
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
import * as SecureStore from 'expo-secure-store'



const Welcome = () => {
  const colorScheme = useColorScheme();

  useEffect(() => {
    SecureStore.setItem("spondled", "true");
  }, [])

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
          <Image
            source={require("@/assets/images/logo-hifi.png")}
            alt="logo"
            style={{
              alignSelf: "center",
              width: 177,
              height: 30,
              resizeMode: "contain",
              marginTop: 198,
            }}
          />

          <View style={w.headContent}>
            <ThemedText style={w.headerText}>Welcome to Spondle</ThemedText>
            <ThemedText style={w.subText}>
              Have fun while being Productive
            </ThemedText>
          </View>
          <View style={{}}>
            <Button
              title="Go to Login"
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

export default Welcome;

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
    gap: 6,
    marginTop: 34,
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
    fontSize: 12,
    fontWeight: 500,
    lineHeight: 16,
  },
});
