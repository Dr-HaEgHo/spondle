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
import { CheckInput } from "@/components/ui/CheckInput";
import { getTopicsNoAuth, registerFamily } from "@/constants/authService";
import { addIdIfExists, removeIdIfExists } from "@/constants/functions";
import { useAuthStore } from "@/store/auth";
import * as SecureStore from "expo-secure-store";
import Toast from "react-native-toast-message";
import { AntDesign } from "@expo/vector-icons";

const InterestTopic = () => {
  const colorScheme = useColorScheme();
  const [loading, setLoading] = useState<boolean>(false);
  const [topics, setTopics] = useState<any[] | null>([]);
  const [selTopics, setSelTopics] = useState<string[]>([]);
  const [disabled, setDisabled] = useState<boolean>(false);
  const [sendLoading, setSendLoading] = useState<boolean>(false);

  const { setup, userId, familyName, setSetup, setId } = useAuthStore();

  const getTopics = async () => {
    setLoading(true);
    try {
      const response = await getTopicsNoAuth();
      if (response && response.topics) {
        setTopics(response.topics);
        console.log("these are the topics::::", response);
      }

      setLoading(false);
    } catch (err) {
      console.log("AXIOS ERROR::::::::::", err);
      setLoading(false);
    }
  };

  const getData = async () => {
    const email = await SecureStore.getItemAsync("user-email");
    email !== null ? setId(email) : null;
  };

  const handleRegister = async () => {
    setSendLoading(true);
    try {
      const response = await registerFamily({
        adminId: userId,
        name: familyName,
        setup: setup,
        topics: selTopics,
      });

      if (response) {
        Toast.show({
          type: "success", // 'success' | 'error' | 'info'
          text1: "Family Registered",
          // text2: 'please try again',
        });
        console.log("REGISTER RESPONSE::::::", response);
        router.push("/(auth)/signup/invite-spouse");
        setSendLoading(false);
      }
    } catch (err) {
      console.log();
      console.log("REGISTER ERROR::::::", err);
      Toast.show({
        type: "error", // 'success' | 'error' | 'info'
        text1: "An Erorr Occured",
        // text2: 'please try again',
      });
      setSendLoading(false);
    }
  };

  const handleToggleSelectTopics = (id: string) => {
    if (selTopics.includes(id)) {
      setSelTopics(() => {
        return selTopics.includes(id)
          ? selTopics.filter((item) => item !== id)
          : selTopics;
      });
    } else {
      setSelTopics([...selTopics, id]);
    }
  };

  useEffect(() => {
    console.log(
      "TOPICS:::::::",
      selTopics,
      `user: ${userId}`,
      familyName,
      setup
    );
    if (!selTopics.length) {
      setDisabled(false);
    } else {
      setDisabled(true);
    }
  }, [selTopics]);

  useEffect(() => {
    getData(); // Always run this on mount

    if (userId === "") {
      getData();
    }
  }, []);

  useEffect(() => {
    getTopics();
  }, []);

  return (
    <>
      <Stack.Screen
        options={{
          // headerShown: false,
          headerLeft: () => (
            <TouchableOpacity
              style={{
                marginLeft: 24,
                // position: "relative",
              }}
              onPress={() => router.push('/(auth)/signup/family-profile')}
            >
              <AntDesign name="arrowleft" size={24} color="black" />
            </TouchableOpacity>
          ),
          headerShadowVisible: false,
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
            <ScrollView
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              style={s.container}
            >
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
                  Select topic of interest
                </ThemedText>
                <ThemedText style={s.subText}>
                  Select topics you’ll like to see on parentCo
                </ThemedText>
              </View>


              <View style={{ gap: 28 }}>
                {loading === true ? (
                  <View
                    style={{
                      backgroundColor: "#fff",
                      flex: 1,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <ThemedText style={{fontSize: 12}}>Loading Topics</ThemedText>
                  </View>
                ) : topics && topics.length ? (
                  topics.map((item: any, idx: number) => (
                    <CheckInput
                      key={idx}
                      label={item.name}
                      onToggle={() => handleToggleSelectTopics(item.id)}
                    />
                  ))
                ) : (
                  <View>
                    <ThemedText style={{fontSize: 12, textAlign: "center"}}>OOPS! No Data</ThemedText>
                  </View>
                )}
              </View>
            </ScrollView>
          </TouchableWithoutFeedback>
          <Button
            title={sendLoading ? "Loading..." : "Continue"}
            disabled={sendLoading || !disabled}
            buttonStyle={{
              marginVertical: 24,
              width: "100%",
              alignSelf: "center",
            }}
            onPress={() => handleRegister()}
          />
        </KeyboardAvoidingView>
      </View>
    </>
  );
};

export default InterestTopic;
