import { s } from "@/assets/styles/auth/signup.styles";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { AntDesign } from "@expo/vector-icons";
import { router, Stack } from "expo-router";
import { useEffect, useState } from "react";
import {
  FlatListComponent,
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
import { FileUploadInput } from "@/components/ui/FileUploadInput";
import { Dropdown } from "@/components/ui/DropDownInput";
import { familyMembers } from "@/constants/data";
import { NotificationModal } from "@/components/ui/NotificationModal";

const InvviteSpouse = () => {
  const colorScheme = useColorScheme();
  const [member, setMember] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [modals, setModals] = useState("push");

  // useEffect(() => {
  //   if (showModal === true) {
  //     setModals("calendar");
  //   }

  // }, [showModal]);

  // useEffect(() => {

  //   if (modals === "calendar") {
  //     setShowCalendar(true);
  //   }
  // }, [modals, showModal]);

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
              onPress={() => router.push('/(auth)/signup/invite-spouse')}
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
                <ThemedText style={s.headerText}>Invite household mambers</ThemedText>
                <ThemedText style={s.subText}>
                  Invite others to use Spondle with you
                </ThemedText>
              </View>

              <View>
                <Input
                  id=""
                  label="Email address"
                  placeholder="Jossiejoe@gmail.com"
                />
                <Dropdown
                  label="Household member role"
                  options={familyMembers}
                  value={member}
                  onSelect={setMember}
                  placeholder="Grandpar"
                />
              </View>

              <Button
                title="Continue"
                buttonStyle={{
                  marginTop: 24,
                  width: "100%",
                  alignSelf: "center",
                }}
                onPress={() => {
                  // router.push("/(auth)/signup/interest-topic");
                  setShowModal(true);
                }}
              />
              <Button
                title="Skip"
                variant="ghost"
                buttonStyle={{
                  width: "100%",
                  alignSelf: "center",
                }}
                onPress={() => {
                  setShowModal(true);
                  // router.push("/(auth)/signup/interest-topic");
                }}
              />

              <NotificationModal
                title="Allow Push Notification"
                subtitle="Enable Push Notification"
                image={
                  <Image
                    source={require("@/assets/images/bell.png")}
                    style={{ width: 65, height: 65, marginBottom: 24 }}
                    width={65}
                    height={65}
                    resizeMode="contain"
                  />
                }
                visible={showModal}
                onClose={() => setShowModal(false)}
                onEnable={() => {
                  setShowModal(false);
                  // handle permission logic here
                }}
              >
                <View style={{ flexDirection: "column" }}>
                  <Button
                    title="Allow Notification"
                    buttonStyle={{
                      marginTop: 12,
                      width: "100%",
                      alignSelf: "center",
                    }}
                    onPress={() => {
                      // router.push("/(auth)/signup/interest-topic");
                      setShowModal(false);
                      setShowCalendar(true);
                    }}
                  />
                  <Button
                    title="Maybe Later"
                    variant="ghost"
                    buttonStyle={{
                      width: "100%",
                      alignSelf: "center",
                    }}
                    onPress={() => {
                      setShowModal(false);
                      setShowCalendar(true);
                      // router.push("/(auth)/signup/interest-topic");
                    }}
                  />
                </View>
              </NotificationModal>

              <NotificationModal
                title="Sync Calendar"
                subtitle="Sync Spondlewith your phone calendar"
                image={
                  <Image
                    source={require("@/assets/images/calendar.png")}
                    style={{ width: 65, height: 65, marginBottom: 24 }}
                    width={65}
                    height={65}
                    resizeMode="contain"
                  />
                }
                visible={showCalendar}
                onClose={() => setShowCalendar(false)}
                onEnable={() => {
                  setShowCalendar(false);
                  // handle permission logic here
                }}
              >
                <View style={{ flexDirection: "column" }}>
                  <Button
                    title="Sync Calendar"
                    buttonStyle={{
                      marginTop: 10,
                      width: "100%",
                      alignSelf: "center",
                    }}
                    onPress={() => {
                      setShowCalendar(false);
                      router.push("/(auth)/welcome");
                    }}
                  />
                  <Button
                    title="Maybe Later"
                    variant="ghost"
                    buttonStyle={{
                      width: "100%",
                      alignSelf: "center",
                    }}
                    onPress={() => {
                      setShowCalendar(false);
                      router.push("/(auth)/welcome");
                    }}
                  />
                </View>
              </NotificationModal>
            </ScrollView>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
      </View>
    </>
  );
};

export default InvviteSpouse;
