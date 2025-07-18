import {
  View,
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
import { useGoBack } from "@/hooks/useGoBack";

const image = require("@/assets/icons/shopping-list.png");
const edit = require("@/assets/icons/edit-black.png");

const WriteNote: React.FC = () => {
  const { note, setNotes } = useToolStore();
  const { goBack } = useGoBack();
  const scrollViewRef = useRef<ScrollView>(null);

  const [loading, setLoading] = useState(false);
  const [checked, setChecked] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [formButtonDisabled, setFormButtonDisabled] = useState(false);

  const [title, setTitle] = useState(note?.title || "");
  // const [body, setBody] = useState(note?.body || "");
  const [body, setBody] = useState("");

  const fetchNotes = async () => {
    try {
      const res = await getFolders("NOTES");
      if (res) {
        console.log("FETCH NOTES SUCCESS::::::", res.folders);
        setNotes(res.folders);
        
      }
    } catch (err) {
      console.log("FETCH NOTES ERROR::::::", err);
    }
  };

  const updateNotes = async (newTitle: string, newBody: string) => {
    const payload = {
      folderId: note.id,
      title: newTitle, 
      body: newBody,
    };

    console.log("This is the payload mehn::::::", payload)

    setLoading(true);
    try {
      const res = await updateNote(payload, note.id);
      if (res) {
        console.log("UPDATE NOTE SUCCESS::::::", res);
        setBody(res.note.body);
        setTitle(res.note.title);
        fetchNotes();
      }
    } catch (err) {
      console.log("UPDATE NOTE ERROR::::::", err);
    } finally {
      setLoading(false);
    }
  };

  const debouncedUpdate = useCallback(debounce(updateNotes, 2000), []);

  useEffect(() => {
    debouncedUpdate(title, body);
  }, [title, body]);

  const handleTitleSubmit = () => {
    if (openEdit) {
      updateNotes(title, body);
      setOpenEdit(false);
    }else{
      setOpenEdit(true);
    }
  };

  useEffect(() => {
    setBody(note?.body);
  }, []);

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          headerStyle: {
            backgroundColor: "#EFE2FF",
          },
          headerTitle: () => null,
          headerLeft: () => (
            <View style={{ marginLeft: 24, flexDirection: "row", gap: 46 }}>
              <TouchableOpacity onPress={() => goBack(1)}>
                <Entypo
                  name="chevron-left"
                  size={20}
                  color={Colors["light"].dashHead}
                />
              </TouchableOpacity>
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 4 }}
              >
                <TextInput
                  allowFontScaling={false}
                  style={{
                    fontSize: 14,
                    fontWeight: "600",
                    padding: 4,
                    paddingHorizontal: 10,
                    borderColor: "#000",
                    borderBottomWidth: openEdit ? 0.5 : 0,
                  }}
                  value={title}
                  editable={openEdit}
                  onChangeText={setTitle}
                />
                <TouchableOpacity
                  onPress={handleTitleSubmit}
                  style={{ width: 16, height: 16, marginLeft: 8 }}
                >
                  {loading ? (
                    <ActivityIndicator size="small" />
                  ) : openEdit ? (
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

      <KeyboardAvoidingView
        style={styles.containerField}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <EmptyShoppingList
          containerStyles={{ padding: 24, paddingTop: 33, flex: 1 }}
        >
          <TextInput
            allowFontScaling={false}
            style={styles.input}
            placeholder="Write your note here..."
            placeholderTextColor={Colors["light"].neutral400}
            multiline
            numberOfLines={6}
            textAlignVertical="top"
            value={body}
            onChangeText={setBody}
          />
        </EmptyShoppingList>
      </KeyboardAvoidingView>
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

export default WriteNote;
