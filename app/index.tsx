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
  Text,
  View,
} from "react-native";
import AntDesign from "@expo/vector-icons/AntDesign";
import * as SecureStore from "expo-secure-store";

const screenWidth = Dimensions.get("window").width;

const Onboarding = () => {
  const colorScheme = useColorScheme();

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
    // getToken();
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
        <ScrollView  showsVerticalScrollIndicator={false} showsHorizontalScrollIndicator={false} style={i.container}>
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
                <Text
                  style={[i.gradientText, { backgroundColor: "transparent" }]}
                >
                  Spark Intentional
                </Text>
              }
            >
              <LinearGradient
                colors={["#ff5400", "#ffffff"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Text style={[i.gradientText, { opacity: 100 }]}></Text>
              </LinearGradient>
            </MaskedView>

            <MaskedView
              style={{
                marginBottom: 8,
              }}
              maskElement={
                <Text
                  style={[i.gradientText, { backgroundColor: "transparent" }]}
                >
                  Conversations
                </Text>
              }
            >
              <LinearGradient
                colors={["#ff5400", "#fff"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Text style={[i.gradientText, { opacity: 100 }]}></Text>
              </LinearGradient>
            </MaskedView>

            <MaskedView
              maskElement={
                <Text
                  style={[i.gradientPara, { backgroundColor: "transparent" }]}
                >
                  Start intentional conversations that deepens the
                </Text>
              }
            >
              <LinearGradient
                colors={["#ff5400", "#f6b697"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Text style={[i.gradientPara, { opacity: 100 }]}></Text>
              </LinearGradient>
            </MaskedView>

            <MaskedView
              style={{
                marginBottom: 22,
              }}
              maskElement={
                <Text
                  style={[i.gradientPara, { backgroundColor: "transparent" }]}
                >
                  bond between you and your partner
                </Text>
              }
            >
              <LinearGradient
                colors={["#ff5400", "#f6b697"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Text style={[i.gradientPara, { opacity: 100 }]}></Text>
              </LinearGradient>
            </MaskedView>

            <Button
              title="Get Started"
              icon={<AntDesign name="arrowright" size={22} color="white" />}
              onPress={() => {
                router.replace("/(auth)/signup/invite-spouse");
              }}
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  ); 
};

export default Onboarding;
