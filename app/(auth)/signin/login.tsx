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


const Signin = () => {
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
              <View style={s.headContent}>
                <ThemedText style={s.headerText}>
                  Welcome Back
                </ThemedText>
                <ThemedText style={s.subText}>
                  We're glad to have you back
                </ThemedText>
              </View>

              <View>
                <Input label="Email Address" placeholder="JossieJoe@gmail.com" />
                <PasswordInput label="Password" placeholder="......" />
                <TouchableOpacity onPress={() => {router.replace('/(auth)/forgot-password/reset-password')}}>
                  <ThemedText style={s.forgotPwd}>Forgot Password?</ThemedText>
                </TouchableOpacity>
              </View>

              <Button title="Sign in" buttonStyle={{
                marginTop:24,
                width: "100%",
                alignSelf: "center"
              }}
              onPress={() => {
                router.push('/(dashboard)/home/home')
              }}
              />

              <View style={s.orLine}>
                <View style={s.line}/>
                <ThemedText style={s.or}>or</ThemedText>
                <View style={s.line}/>
              </View>

              <View style={{gap: 24}}>   
                <Button title="Login With Google" variant="outline" buttonStyle={{
                  paddingVertical: 12,
                  width: "100%"
                }}
                textStyle={{
                  fontWeight: 500,
                }}
                iconFront={<Image source={require("@/assets/images/google.png")} alt="" width={24} height={24} />}
                />
                <Button title="Login With Google" variant="outline" buttonStyle={{
                  paddingVertical: 12,
                  width: "100%"
                }} 
                textStyle={{
                  fontWeight: 500
                }}
                iconFront={<Image source={require("@/assets/images/apple.png")} alt="" width={24} height={24} />}
                />
              </View>

              <View style={s.cta}>
                <ThemedText style={s.question}>New to ParentCo?</ThemedText>
                <TouchableOpacity onPress={() => {router.replace('/(auth)/signup/signup')}}>
                <ThemedText style={s.ctaText}>Sign up</ThemedText>

                </TouchableOpacity>
              </View>

            </ScrollView>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </>
  );
};

export default Signin;
