import { s } from "@/assets/styles/home/home.styles";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { AntDesign } from "@expo/vector-icons";
import { router, Stack } from "expo-router";
import React from "react";
import {
  FlatList,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  useColorScheme,
  View,
} from "react-native";
// import { View } from "react-native-safe-area-context";
import { Icon } from "@iconify/react";
import { TaskCard } from "@/components/home/TaskCard";
import { PromptCard } from "@/components/home/PromptCard";
import { tasks } from "@/constants/data";

const Home = () => {
  const colorScheme = useColorScheme();

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: false,
          headerShadowVisible: false,
        }}
      />
      <View
        style={[
          styles.safeContainer,
          { backgroundColor: colorScheme === "dark" ? "#ffffff" : "#fff" },
        ]}
      >
        <View style={styles.container}>
          <View style={s.headContent}>
            <ThemedText style={s.headerText}>Prompt of the day</ThemedText>
            <PromptCard
              question="What’s one fun activity we can do this weekend?"
              // backgroundImage={require("@/assets/images/logo-hifi.png")} // Add your icon or use any local/remote image
            />
          </View>

          <View style={s.flatContent}>
            <ThemedText style={s.headerText}>Upcoming Tasks</ThemedText>
            <ThemedText style={s.subText}>
              Quick overview of important upcoming tasks
            </ThemedText>
            <View style={{ flex: 1 }}>
              <FlatList
                data={tasks}
                numColumns={2}
                // style={{flex:1}}
                columnWrapperStyle={{
                  justifyContent: "space-between", // or 'flex-start' with margins
                  gap: 12, // optional if supported (RN 0.71+)
                  marginBottom: 16,
                  flex: 1, // vertical gap
                  // backgroundColor: "pink"
                }}
                scrollEnabled={true}
                keyExtractor={(item, idx: number) => idx.toString()}
                contentContainerStyle={styles.flatContainer}
                renderItem={({ item }) => (
                  <TaskCard
                    title="Organize Kids rooms before prepping for family trip"
                    avatars={[
                      {
                        uri: "https://randomuser.me/api/portraits/men/1.jpg",
                      },
                      {
                        uri: "https://randomuser.me/api/portraits/women/1.jpg",
                      },
                    ]}
                  />
                )}
              />
            </View>
          </View>
        </View>
      </View>
    </>
  );
};

export default Home;

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 26,
    // backgroundColor: "purple"
  },
  container: {
    flex: 1,
    // backgroundColor: "green"
  },
  flatContainer: {
    flexDirection: "column",
    justifyContent: "space-between",
    gap: 0,
    marginTop: 0,
    width: "100%",
    // backgroundColor: "brown",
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
});
