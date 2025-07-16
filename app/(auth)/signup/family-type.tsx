import { s } from "@/assets/styles/auth/signup.styles";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { AntDesign } from "@expo/vector-icons";
import { router, Stack } from "expo-router";
import { useEffect, useState } from "react";
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  useColorScheme,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Icon } from "@iconify/react";
import { useAuthStore } from "@/store/auth";
import { Colors } from "@/constants/Colors";

const FamilyType = () => {
  const colorScheme = useColorScheme();

  const { setSetup } = useAuthStore();

  const [isDisabled, setIsDisabled] = useState<boolean>(false);
  const [setupLocal, setSetupLocal] = useState<string>("");

  const handleContinue = (value: string) => {
    setSetup(value);
    router.push("/(auth)/signup/family-profile");
  };

  useEffect(() => {
    if (setupLocal === "") {
      setIsDisabled(true);
    } else {
      setIsDisabled(false);
    }
  }, [setupLocal]);

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          headerLeft: () => (
            <TouchableOpacity
              style={{
                marginLeft: 24,
                // position: "relative",
              }}
              onPress={() => router.push('/(auth)/signup/signup')}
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
              <View style={s.headContent}>
                <ThemedText style={s.headerText}>
                  Select Your household type
                </ThemedText>
                <ThemedText style={s.subText}>
                  What type of household do you have?
                </ThemedText>
              </View>

              <View style={{ gap: 24 }}>
                <Button
                  title="We have kids"
                  onPress={() => {
                    setSetupLocal("PARENTING");
                  }}
                  variant="outline"
                  buttonStyle={{
                    paddingVertical: 12,
                    width: "100%",
                    borderRadius: 99,
                    borderColor:
                      setupLocal === "PARENTING"
                        ? Colors["light"].primary
                        : Colors["light"].borderGray,
                  }}
                  textStyle={{
                    fontWeight: 500,
                    color:
                      setupLocal === "PARENTING"
                        ? Colors["light"].primary
                        : Colors["light"].borderGray,
                  }}
                  iconFront={
                    <Image
                      source={require("@/assets/images/parent.png")}
                      alt=""
                      width={24}
                      height={24}
                    />
                  }
                />
                <Button
                  title="We don’t have kids yet"
                  onPress={() => {
                    setSetupLocal("PARTNERED");
                  }}
                  variant="outline"
                  buttonStyle={{
                    paddingVertical: 12,
                    width: "100%",
                    borderRadius: 99,
                    borderColor:
                      setupLocal === "PARTNERED"
                        ? Colors["light"].primary
                        : Colors["light"].borderGray,
                    filter: "grayscale(100%)",
                  }}
                  textStyle={{
                    fontWeight: 500,
                    color:
                      setupLocal === "PARTNERED"
                        ? Colors["light"].primary
                        : Colors["light"].borderGray,
                  }}
                  iconFront={
                    <Image
                      source={require("@/assets/images/partner.png")}
                      alt=""
                      width={24}
                      height={24}
                    />
                  }
                />
                <Button
                  title="👩‍👦Single household"
                  onPress={() => {
                    setSetupLocal("SINGLE");
                  }}
                  variant="outline"
                  buttonStyle={{
                    paddingVertical: 12,
                    width: "100%",
                    borderRadius: 99,
                    borderColor:
                      setupLocal === "SINGLE"
                        ? Colors["light"].primary
                        : Colors["light"].borderGray,
                    filter: "grayscale(100%)",
                  }}
                  textStyle={{
                    fontWeight: 500,
                    color:
                      setupLocal === "SINGLE"
                        ? Colors["light"].primary
                        : Colors["light"].borderGray,
                  }}
                  // iconFront={
                  //   <Image
                  //     source={require("@/assets/images/partner.png")}
                  //     alt=""
                  //     width={24}
                  //     height={24}
                  //   />
                  // }
                />
                <Button
                  title=" Flatmates (Shared home, siblings)"
                  onPress={() => {
                    setSetupLocal("SHARED");
                  }}
                  variant="outline"
                  buttonStyle={{
                    paddingVertical: 12,
                    width: "100%",
                    borderRadius: 99,
                    borderColor:
                      setupLocal === "SHARED"
                        ? Colors["light"].primary
                        : Colors["light"].borderGray,
                    filter: "grayscale(100%)",
                  }}
                  textStyle={{
                    fontWeight: 500,
                    color:
                      setupLocal === "SHARED"
                        ? Colors["light"].primary
                        : Colors["light"].borderGray,
                  }}
                  // iconFront={
                  //   <Image
                  //     source={require("@/assets/images/partner.png")}
                  //     alt=""
                  //     width={24}
                  //     height={24}
                  //   />
                  // }
                />
              </View>

              <Button
                title="Continue"
                disabled={isDisabled}
                buttonStyle={{
                  marginTop: 24,
                  width: "100%",
                  alignSelf: "center",
                }}
                onPress={() => {
                  handleContinue(setupLocal);
                }}
              />
            </ScrollView>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
      </View>
    </>
  );
};

export default FamilyType;

// PARENTING
//   PARTNERED
//   SINGLE

const we = StyleSheet.create({
  // grayscaleButton: {
  //   filter: grayscale(100%);
  // }
});
