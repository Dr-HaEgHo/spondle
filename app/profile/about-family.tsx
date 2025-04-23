import { s } from "@/assets/styles/home/home.styles";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { AntDesign, Entypo } from "@expo/vector-icons";
import { router, Stack } from "expo-router";
import React, { useContext, useEffect, useState } from "react";
import {
  FlatList,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  useColorScheme,
  View,
} from "react-native";
// import { View } from "react-native-safe-area-context";
import { Icon } from "@iconify/react";
import { TaskCard } from "@/components/home/TaskCard";
import { PromptCard } from "@/components/home/PromptCard";
import {
  FamilySetup,
  partnerPrompts,
  topics
} from "@/constants/data";
import { chat, GlobalContext } from "@/context/context";
import { useFindData } from "@/hooks/useFindData";
import { Colors } from "@/constants/Colors";
import { Dropdown } from "@/components/ui/DropDownInput";
import { CheckInput } from "@/components/ui/CheckInput";

const AboutYourFamily = () => {
  const colorScheme = useColorScheme();
  const { setChat, setChatTheme, setTopics, seeHeader } =
    useContext(GlobalContext);
  const [idSelector, setSelector] = useState("");
  const [member, setMember] = useState("");

  const result = useFindData(partnerPrompts, "selector", idSelector);

  const handleChats = (data: any, sel: string) => {
    const result = data.find((item: chat) => item.selector === sel);
    setChat(result);
  };

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          headerLeft: () => (
            <TouchableOpacity
              style={{
                marginLeft: 24,
                position: "relative",
              }}
              onPress={() => router.push('/(dashboard)/profile/my-profile')}
            >
              <Entypo name="chevron-left" size={24} color="#000" />
            </TouchableOpacity>
          ),
          headerShadowVisible: true,
          headerTitle: () => (
            <View style={{ paddingLeft: 16 }}>
              <Text style={{ fontSize: 18, fontWeight: 600 }}>
                About Your Family
              </Text>
            </View>
          ),
          headerTitleAlign: "left",
        }}
      />

      <ScrollView contentContainerStyle={{gap: 4}} style={styles.safeContainer}>
        <Input label="Family Name" placeholder="JossieJoe@gmail.com" />
        <Dropdown
          label="Family Setup"
          options={FamilySetup}
          value={member}
          onSelect={setMember}
          placeholder="Grandpar"
        />
        <PasswordInput label="Current Password" placeholder="......" />
        <PasswordInput label="New Password" placeholder="......" />
        <Text style={styles.label}>Select Topic of Interest</Text>
        <View style={{ gap: 24 }}>
          {topics &&
            topics.map((item: string, idx: number) => (
              <CheckInput
                key={idx}
                label={item}
                containerStyle={{
                  paddingVertical: 9,
                  paddingHorizontal: 10,
                  borderColor: Colors["light"].borderGray,
                }}
                // onToggle={() => {}}
              />
            ))}
        </View>

      </ScrollView>
        <View style={styles.buttons}>
          <Button
            title="Save Changes"
            fullWidth={false}
            variant="primary"
            buttonStyle={{
              width: "48%",
            }}
          />
          <Button
            title="Cancel"
            fullWidth={false}
            variant="outline"
            buttonStyle={{
              width: "48%",
            }}
          />
        </View>
    </>
  );
};

export default AboutYourFamily;

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 20,
    backgroundColor: Colors["light"].background,
    paddingBottom: 80,

    // backgroundColor: "purple"
  },
  container: {
    flex: 1,
  },
  names: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  flatContainer: {
    flexDirection: "column",
    justifyContent: "space-between",
    gap: 0,
    marginTop: 0,
    width: "100%",
    // backgroundColor: "brown",
  },
  seeAll: {
    color: "#6B7280",
    backgroundColor: "orange",
    width: 100,
    textAlign: "right",
  },
  item: {
    margin: 8,
    backgroundColor: "#eee",
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
  },
  text: {
    fontWeight: "600",
    fontSize: 16,
  },
  label:{
    marginTop: 8,
    color: "#333",
    fontSize: 14,
    fontWeight: "600",
  },
  buttons: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    backgroundColor: Colors['light'].background,
    paddingTop: 20,
    paddingBottom: 40
  },
});
