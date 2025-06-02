import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  FlatList,
} from "react-native";
import { router, Stack } from "expo-router";
import { Colors } from "@/constants/Colors";
import Entypo from "@expo/vector-icons/Entypo";
import { useFonts } from "expo-font";
import { useRef, useState } from "react";
import { ThemedText } from "@/components/ThemedText";
import { categories, chores, NotificationFrequencies, subcategories } from "@/constants/data";
import ChoresCard from "@/components/tools/chores/ChoresCard";
import { Input } from "@/components/ui/Input";
import { MultipleDateInput } from "@/components/tools/chores/MultipleDateInput";
import { MultipleTimeInput } from "@/components/tools/chores/MultipleTimeInput";
import { AssingTask } from "@/components/tools/chores/AssignTask";
import { Dropdown } from "@/components/ui/DropDownInput";
import { Button } from "@/components/ui/Button";
import { FontAwesome6 } from "@expo/vector-icons";
import { NotificationModal } from "@/components/ui/NotificationModal";
import { DropdownPush } from "../../../components/tools/chores/DropDownPush";

const image = require("@/assets/images/chores.png");

const NewChore: React.FC = () => {
  const [freq, setFreq] = useState("");
  const [formButtonDisabled, setFormButtonDisabled] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [open, setOpen] = useState<boolean>(false);
  const [ subCat, setSubCat ] = useState<string>("")

  const handleSubmit = () => {};

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          headerStyle: {
            backgroundColor: Colors["light"].background, // change to your desired color
          },
          headerTitle: () => null,
          headerLeft: () => (
            <TouchableOpacity
              style={{
                marginLeft: 24,
                position: "relative",
                flexDirection: "row",
                alignItems: "center",
                gap: 46,
              }}
              onPress={() => {
                router.back();
              }}
            >
              <Entypo
                name="chevron-left"
                size={20}
                color={Colors["light"].dashHead}
              />
              <View style={{ paddingLeft: 0 }}>
                <Text style={{ fontSize: 14, fontWeight: 600 }}>
                  Create a shopping list
                </Text>
              </View>
            </TouchableOpacity>
          ),
          headerShadowVisible: false,
        }}
      />

      {/* Existing return structure here */}
      <ScrollView style={styles.container}>
        <View style={styles.contain}>
          <View style={styles.form}>
            <DropdownPush
              label="Category"
              options={categories}
              value={freq}
              onSelect={setFreq}
              setAddOpen={setOpen}
              ctaTitle="Add new category"
              />
            <DropdownPush
              label="Category"
              options={subcategories}
              value={subCat}
              onSelect={setSubCat}
              setAddOpen={setOpen}
              ctaTitle="Add new sub category"
            />

            <Input label="Item 1" value="Celery" />
            <Input label="Item 2" value="Carrot" />
            <Button
              title="Add new item"
              variant="outline"
              buttonStyle={{
                width: "100%",
                borderColor: Colors["light"].neutral400,
                paddingVertical: 12,
                paddingHorizontal: 10,
                borderRadius: 16,
                marginTop: 14,
                justifyContent: "flex-start",
              }}
              textStyle={{
                color: Colors["light"].neutral700,
              }}
              iconFront={
                <FontAwesome6
                  name="add"
                  size={14}
                  color={Colors["light"].neutral700}
                />
              }
            />
          </View>
          <View style={styles.buttons}>
            <Button
              title={loading ? "Saving" : "Save Changes"}
              fullWidth={false}
              variant="primary"
              onPress={() => handleSubmit()}
              disabled={!formButtonDisabled}
              buttonStyle={{
                backgroundColor: Colors["light"].chorePurple,
                width: "48%",
              }}
            />
            <Button
              title="Cancel"
              fullWidth={false}
              onPress={() => router.back()}
              variant="outline"
              textStyle={{
                color: Colors["light"].chorePurple,
              }}
              buttonStyle={{
                borderColor: Colors["light"].chorePurple,
                width: "48%",
              }}
            />
          </View>
        </View>
      </ScrollView>
      <NotificationModal
        title="Add new category"
        titleStyles={{
          textAlign: "left"
        }}
        // subtitle="Enable Push Notification"
        visible={open}
        onClose={() => setOpen(false)}
        onEnable={() => {
          setOpen(false);
          // handle permission logic here
        }}
        setClose={setOpen}
        actionStyles={{
          flexDirection: "column",
          paddingHorizontal: 18,
        }}
      >
        <View>
          <Input
            label="Category Name"
            // onChangeText={(value) => setRole(value)}
            labelStyle={{
              fontWeight: 500,
              fontSize: 12,
            }}
            containerStyle={{
              marginBottom: 26,
              marginTop: -6,
            }}
            placeholder=""
          />
        </View>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Button
            title={loading ? "Saving..." : "Save"}
            buttonStyle={{
              width: "48%",
              alignSelf: "center",
              backgroundColor: Colors["light"].chorePurple
            }}
            disabled={!formButtonDisabled}
            onPress={() => {
              // addNewRole();
              setOpen(false);
            }}
          />
          <Button
            title="Cancel"
            variant="outline"
            buttonStyle={{
              width: "48%",
              alignSelf: "center",
              borderColor: Colors["light"].chorePurple,

            }}
            textStyle={{
              color: Colors["light"].chorePurple
            }}
            onPress={() => {
              setOpen(false);
              // router.push("/(auth)/signup/interest-topic");
            }}
          />
        </View>
      </NotificationModal>
      <NotificationModal
        title="Add new sub category"
        titleStyles={{
          textAlign: "left"
        }}
        // subtitle="Enable Push Notification"
        visible={open}
        onClose={() => setOpen(false)}
        onEnable={() => {
          setOpen(false);
          // handle permission logic here
        }}
        setClose={setOpen}
        actionStyles={{
          flexDirection: "column",
          paddingHorizontal: 18,
        }}
      >
        <View>
          <Input
            label="Sub category Name"
            // onChangeText={(value) => setRole(value)}
            labelStyle={{
              fontWeight: 500,
              fontSize: 12,
            }}
            containerStyle={{
              marginBottom: 26,
              marginTop: -6,
            }}
            placeholder=""
          />
        </View>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Button
            title={loading ? "Saving..." : "Save"}
            buttonStyle={{
              width: "48%",
              alignSelf: "center",
              backgroundColor: Colors["light"].chorePurple
            }}
            disabled={!formButtonDisabled}
            onPress={() => {
              // addNewRole();
              setOpen(false);
            }}
          />
          <Button
            title="Cancel"
            variant="outline"
            buttonStyle={{
              width: "48%",
              alignSelf: "center",
              borderColor: Colors["light"].chorePurple,

            }}
            textStyle={{
              color: Colors["light"].chorePurple
            }}
            onPress={() => {
              setOpen(false);
              // router.push("/(auth)/signup/interest-topic");
            }}
          />
        </View>
      </NotificationModal>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: Colors["light"].background,
  },
  contain: {
    paddingHorizontal: 24,
  },
  form: {
    paddingTop: 20,
  },
  header: {
    paddingHorizontal: 24,
    marginBottom: 33,
    backgroundColor: "#EFE2FF",
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    height: 60,
  },
  headerText: {
    color: Colors["light"].neutral700,
    fontSize: 12,
    fontWeight: 700,
    lineHeight: 12,
    marginBottom: 5,
    marginTop: 4,
  },
  headerSubtext: {
    color: Colors["light"].neutral700,
    lineHeight: 12,
    fontSize: 12,
    fontWeight: 400,
  },
  imageView: {
    right: 0,
    width: 66,
    height: 66,
    borderRadius: 999,
    backgroundColor: "#8959C6",
    overflow: "hidden",
    padding: 12,
    bottom: -24,
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
    // backgroundColor:"orange"
  },
  flatContainer: {
    flexDirection: "column",
    justifyContent: "space-between",
    gap: 0,
    marginTop: 0,
    width: "100%",
    // backgroundColor: "brown",
  },
  buttons: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: Colors["light"].background,
    paddingTop: 20,
    paddingBottom: 40,
  },
});

export default NewChore;
