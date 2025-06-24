import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  ActivityIndicator,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { router, Stack } from "expo-router";
import { Colors } from "@/constants/Colors";
import Entypo from "@expo/vector-icons/Entypo";
import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import EmptyShoppingList from "@/components/tools/chores/EmptyShoppingList";
import { useToolStore } from "@/store/tools";
import { NotificationModal } from "@/components/ui/NotificationModal";
import { Input } from "@/components/ui/Input";
import { debounce } from "@/constants/functions";
import { GlobalContext } from "@/context/context";
import { getFolders, getNotes, updateNote } from "@/constants/toolService";
import { AntDesign } from "@expo/vector-icons";

const image = require("@/assets/icons/shopping-list.png");
const edit = require("@/assets/icons/edit-black.png");

const FullShoppingList: React.FC = () => {
  const { note, setNotes } = useToolStore();

  const scrollViewRef = useRef<ScrollView>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const [list, setList] = useState<any[] | null>([...Array(2)]);
  const { shopList } = useToolStore();
  const [checked, setChecked] = useState<boolean>(false);
  const [openEdit, setOpenEdit] = useState<boolean>(false);
  const [formButtonDisabled, setFormButtonDisabled] = useState<boolean>(false);
  const [body, setBody] = useState<string>(note.body);
  const [title, setTitle] = useState<string>(note.title);


  const fetchNotes = async () => {
    try {
      const res = await getFolders("NOTES");
      if (res) {
        console.log("FETCH NOTES SUCCESS::::::", res);
        setNotes(res.folders);
      }
    } catch (err: any) {
      console.log("FETCH ERROR SUCCESS::::::", err);
    }
  };

  const updateNotes = async (title: string, body: string) => {
    console.log("WE HAVE DEBOUNCED SUCCESSFULLY:::", title, body);
    const payload = {
      folderId: note.id as string,
      title: title,
      body: body,
    };
    console.log("WE HAVE DEBOUNCED SUCCESSFULLY PAYLOAD:::", payload);

    setLoading(true);
    try {
      const res = await updateNote(payload, note.id as string);
      if (res) {
        console.log("UPDATE NOTE SUCCESS::::::", res);
        setBody(res.note.body);
        setTitle(res.note.title);

        fetchNotes();
        router.push("chores/write-note");
      }
      setLoading(false);
    } catch (err: any) {
      console.log("UPDATE NOTE ERROR::::::", err);
      setLoading(false);
    }
  };

  const debouncedUpdate = useCallback(debounce(updateNotes, 2000), []);

  // const handleChangeBody = (value: string) => {
  //   console.log("THE VALUE:::::", value);
  //   setBody(value);
  //   // debouncedUpdate();
  // };

  // const handleChangeTitle = (value: string) => {
  //   console.log("THE VALUE:::::", value);
  //   setTitle(value);
  //   // debouncedUpdate();
  // };

  useEffect(() => {
    debouncedUpdate(title, body);
    console.log("THE TWO VALUES", title, body)
  }, [title, body]);

  // useEffect(() => {
  //   if (note?.body) {
  //     setBody(note.body);
  //   }

  //   if (note?.title) {
  //     setTitle(note.title);
  //   }
  // }, [note]);

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          headerStyle: {
            backgroundColor: "#EFE2FF", // change to your desired color
          },
          headerTitle: () => null,
          headerLeft: () => (
            <View
              style={{
                marginLeft: 24,
                position: "relative",
                flexDirection: "row",
                alignItems: "center",
                gap: 46,
              }}
            >
              <TouchableOpacity
                onPress={() => {
                  router.back();
                }}
              >
                <Entypo
                  name="chevron-left"
                  size={20}
                  color={Colors["light"].dashHead}
                />
              </TouchableOpacity>
              <View
                style={{
                  paddingLeft: 0,
                  alignItems: "center",
                  flexDirection: "row",
                  gap: 4,
                }}
              >
                <TextInput
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    padding: 4,
                    paddingHorizontal: 10,
                    borderColor: "#000",
                    borderBottomWidth: openEdit === true ? 0.5 : 0,
                  }}
                  aria-disabled
                  value={title}
                  editable={openEdit}
                  onChangeText={(val: string) => {
                    // handleChangeTitle(val);
                    setTitle(val);
                  }}
                />
                {/* <Text style={{ fontSize: 14, fontWeight: 600 }}>
                  {title}
                  {folderId}
                </Text> */}
                <TouchableOpacity
                  onPress={() => setOpenEdit(!openEdit)}
                  style={{
                    width: 16,
                    height: 16,
                    marginLeft: 8,
                  }}
                >
                  {loading === true ? (
                    <ActivityIndicator />
                  ) : openEdit === true ? (
                    <AntDesign
                      name="check"
                      size={18}
                      color={Colors["light"].purple}
                    />
                  ) : (
                    <Image
                      source={edit}
                      style={{
                        width: "100%",
                        height: "100%",
                        resizeMode: "contain",
                      }}
                    />
                  )}
                </TouchableOpacity>
              </View>
            </View>
          ),
          headerShadowVisible: false,
        }}
      />

      {/* Existing return structure here */}
      <KeyboardAvoidingView
        style={styles.containerField}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <EmptyShoppingList
          containerStyles={{
            padding: 24,
            paddingTop: 33,
            flex: 1,
          }}
        >
          {/* {note !== null && <Text>{note.id}</Text>} */}
          <TextInput
            style={[styles.input]}
            placeholderTextColor={Colors["light"].neutral400}
            multiline
            numberOfLines={6}
            placeholder="Write your note here..."
            value={body === "" ? note.body : body}
            onChangeText={(value: string) => {
              setBody(value);
              // handleChangeBody(value)
            }}
            textAlignVertical="top"
          />
        </EmptyShoppingList>
      </KeyboardAvoidingView>
      {/* 
      <NotificationModal
        title="Rename Template"
        titleStyles={{
          textAlign: "left",
        }}
        // subtitle="Enable Push Notification"
        visible={openEdit}
        onClose={() => setOpenEdit(false)}
        onEnable={() => {
          setOpenEdit(false);
          // handle permission logic here
        }}
        setClose={setOpenEdit}
        actionStyles={{
          flexDirection: "column",
          paddingHorizontal: 18,
        }}
      >
        <View>
          <Input
            label="Template Name"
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
              backgroundColor: Colors["light"].chorePurple,
            }}
            disabled={!formButtonDisabled}
            onPress={() => {
              // addNewRole();
              setOpenEdit(false);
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
              color: Colors["light"].chorePurple,
            }}
            onPress={() => {
              setOpenEdit(false);
              // router.push("/(auth)/signup/interest-topic");
            }}
          />
        </View>
      </NotificationModal> */}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: Colors["light"].tools100,
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 8,
    paddingBottom: 15,
    marginBottom: 20,
  },
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
  },
  containerField: {
    flex: 1,
    // padding: 16,
  },
  input: {
    flex: 1,
    fontSize: 12,
    padding: 12,
    backgroundColor: Colors["light"].background,
    textAlignVertical: "top",
    lineHeight: 12,
  },
  category: {
    color: Colors["light"].foreground,
    fontWeight: 500,
    fontSize: 20,
    marginBottom: 16,
    // marginLeft: 10,
  },
  detailWrapper: {
    backgroundColor: Colors["light"].background,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginTop: 6,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  // detail: {},
  // input: {
  //   flex: 1,
  //   fontSize: 16,
  //   backgroundColor: "yellow",
  //   borderRadius: 8,
  //   color: "#333",
  // },
  title: {
    fontSize: 16,
    fontWeight: 400,
    color: Colors["light"].foreground,
    lineHeight: 20,
    marginBottom: 15,
  },
  timeWrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  time: {
    lineHeight: 20,
    fontSize: 10,
    color: Colors["light"].neutral400,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 3,
    backgroundColor: Colors["light"].neutral400,
  },
  imgWrapper: {
    width: 20,
    height: 20,
    borderRadius: 20,
    alignItems: "center",
    overflow: "hidden",
  },
  img: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
  },
});

export default FullShoppingList;
