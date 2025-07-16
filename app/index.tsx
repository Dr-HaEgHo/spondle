import { i } from "@/assets/styles/index.styles";
import { Button } from "@/components/ui/Button";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import MaskedView from "@react-native-masked-view/masked-view";
import { LinearGradient } from "expo-linear-gradient";
import { router, Stack } from "expo-router";
import { useEffect, useState } from "react";
import {
  Dimensions,
  Image,
  SafeAreaView,
  ScrollView,
  View,
} from "react-native";
import AntDesign from "@expo/vector-icons/AntDesign";
import * as SecureStore from "expo-secure-store";
import { ThemedText } from "@/components/ThemedText";
import { useAuthStore } from "@/store/auth";

const screenWidth = Dimensions.get("window").width;

const Onboarding = () => {
  const colorScheme = useColorScheme();
  const { setIsReady } = useAuthStore();

  // const getToken = async () => {
  //   const token = await SecureStore.getItemAsync("parentco-token");

  //   console.log("this is our secure token:::::", token);

  //   if (token) {
  //     router.replace("/(dashboard)/home/home");
  //   } else {
  //     router.replace("/(auth)/signin/login");
  //   }
  // };

  useEffect(() => {
    setIsReady(true);
  }, []);

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: false,
          headerShadowVisible: false,
        }}
      />
      {/* <Stack.Screen
        options={{
          headerLeft: () => (
            <Image
              source={require("../assets/images/logo-hifi.png")}
              style={{ width: 96, height: 16, resizeMode: "contain" }}
            />
          ),
          headerTitleAlign: "left",
          title: "",
          headerStyle: {
            backgroundColor: colorScheme === "dark" ? "white" : "white",
          },
          headerShadowVisible: false,
        }}
      /> */}
      <SafeAreaView style={i.safeContainer}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          style={i.container}
        >
          <Image
            source={require("@/assets/images/pills.png")}
            alt="title"
            style={{
              width: 372,
              height: 480,
              marginHorizontal: "auto",
              backgroundColor: "",
              aspectRatio: 372 / 480,
              // height: undefined,
              resizeMode: "contain", // or "contain"
            }}
            resizeMode="contain"
          />
          <View style={i.content}>
            <MaskedView
              maskElement={
                <ThemedText
                  style={[i.gradientText, { backgroundColor: "transparent" }]}
                >
                  Spark Intentional
                </ThemedText>
              }
            >
              <LinearGradient
                colors={["#ff5400", "#ffffff"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <ThemedText
                  style={[i.gradientText, { opacity: 100 }]}
                ></ThemedText>
              </LinearGradient>
            </MaskedView>

            <MaskedView
              style={{
                marginBottom: 8,
              }}
              maskElement={
                <ThemedText
                  style={[i.gradientText, { backgroundColor: "transparent" }]}
                >
                  Conversations
                </ThemedText>
              }
            >
              <LinearGradient
                colors={["#ff5400", "#fff"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <ThemedText
                  style={[i.gradientText, { opacity: 100 }]}
                ></ThemedText>
              </LinearGradient>
            </MaskedView>

            <MaskedView
              maskElement={
                <ThemedText
                  style={[i.gradientPara, { backgroundColor: "transparent" }]}
                >
                  Start intentional conversations that deepens the
                </ThemedText>
              }
            >
              <LinearGradient
                colors={["#ff5400", "#f6b697"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <ThemedText
                  style={[i.gradientPara, { opacity: 100 }]}
                ></ThemedText>
              </LinearGradient>
            </MaskedView>

            <MaskedView
              style={{
                marginBottom: 22,
              }}
              maskElement={
                <ThemedText
                  style={[i.gradientPara, { backgroundColor: "transparent" }]}
                >
                  bond between you and your partner
                </ThemedText>
              }
            >
              <LinearGradient
                colors={["#ff5400", "#f6b697"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <ThemedText
                  style={[i.gradientPara, { opacity: 100 }]}
                ></ThemedText>
              </LinearGradient>
            </MaskedView>

            <Button
              title="Get Started"
              icon={<AntDesign name="arrowright" size={22} color="white" />}
              onPress={() => {
                router.replace("/(auth)/signup/family-type");
              }}
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
};

export default Onboarding;
