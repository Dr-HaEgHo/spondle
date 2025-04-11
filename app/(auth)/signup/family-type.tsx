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


const FamilyType = () => {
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
              <TouchableOpacity style={{marginBottom: 18}} onPress={() => {router.back()}}>
                <AntDesign name="arrowleft" size={24} color="black"/>
              </TouchableOpacity>
              <View style={s.headContent}>
                <ThemedText style={s.headerText}>
                  Select Your Family Type
                </ThemedText>
                <ThemedText style={s.subText}>
                  What type of family do you have
                </ThemedText>
              </View>

              
              <View style={{gap: 24}}>   
                <Button title="Parenting Family" variant="outline" buttonStyle={{
                  paddingVertical: 12,
                  width: "100%"
                }}
                textStyle={{
                  fontWeight: 500,
                }}
                iconFront={<Image source={require("@/assets/images/parent.png")} alt="" width={24} height={24} />}
                />
                <Button title="Login With Google" variant="outline" buttonStyle={{
                  paddingVertical: 12,
                  width: "100%"
                }} 
                textStyle={{
                  fontWeight: 500
                }}
                iconFront={<Image source={require("@/assets/images/partner.png")} alt="" width={24} height={24} />}
                />
              </View>

              <Button title="Continue" buttonStyle={{
                marginTop:24,
                width: "100%",
                alignSelf: "center"
              }}
              onPress={() => {
                router.push('/(auth)/signup/family-profile')
              }}
              />


             
            </ScrollView>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </>
  );
};

export default FamilyType;
