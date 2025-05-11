import { s } from "@/assets/styles/home/home.styles";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { AntDesign, Entypo } from "@expo/vector-icons";
import { router, Stack } from "expo-router";
import { useContext, useEffect, useState } from "react";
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
import { basicFeatures, FamilySetup, partnerPrompts, topics } from "@/constants/data";
import { chat, GlobalContext } from "@/context/context";
import { useFindData } from "@/hooks/useFindData";
import { Colors } from "@/constants/Colors";
import { Dropdown } from "@/components/ui/DropDownInput";
import { CheckInput } from "@/components/ui/CheckInput";

const Basic = () => {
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
                ParentCo Basic
              </Text>
            </View>
          ),
          headerTitleAlign: "left",
        }}
      />

      <ScrollView  showsVerticalScrollIndicator={false} showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 4 }}
        style={styles.safeContainer}
      >
        <View style={styles.card}>
          <Text style={styles.basic}>Basic Tier</Text>
          <Text style={styles.price}>$0</Text>
          <Button
            title="Upgrade Plan"
            variant="outline"
            buttonStyle={{
              borderWidth: 1,
              borderColor: "white",
              paddingVertical: 10,
              paddingHorizontal: 18,
              marginBottom: 24,
            }}
            textStyle={{
              color: "white",
              fontWeight: 400,
            }}
          />
          {
            basicFeatures && basicFeatures.map((item, idx) => (
              <View style={styles.check} key={idx}>
                <Image
                  source={require("@/assets/icons/checkmark.png")}
                  style={{
                    width: 14,
                    height: 14,
                    resizeMode: "contain"
                  }}
                />
                
                <Text style={styles.title}>{item.title}</Text>
              </View>
            ))
          }
        </View>
      </ScrollView>
    </>
  );
};

export default Basic;

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 20,
    backgroundColor: Colors["light"].background,
    paddingBottom: 80,

    // backgroundColor: "purple"
  },
  card: {
    backgroundColor: Colors["light"].primary,
    borderRadius: 10,
    paddingHorizontal: 18,
    paddingVertical: 13,
  },
  basic: {
    fontSize: 14,
    fontWeight: 400,
    color: "white",
    marginBottom: 8,
  },
  price: {
    fontSize: 22,
    fontWeight: 700,
    color: "white",
    marginBottom: 16,
  },
  check:{ 
    flexDirection: "row",
    gap: 13,
    marginBottom: 14,
    width: "94%"
  },
  title: {
    color: "white",
    fontSize: 12,
    fontWeight: 400
  },
});
