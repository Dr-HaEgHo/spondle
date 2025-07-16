import { useState } from "react";
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Platform,
  GestureResponderEvent,
} from "react-native";
// import * as DocumentPicker from "expo-document-picker";
import * as ImagePicker from "expo-image-picker";
import { AntDesign } from "@expo/vector-icons";
import { Colors } from "@/constants/Colors";
import { CloudAdd } from "iconsax-react-native";
import { s } from "@/assets/styles/auth/signup.styles";
import { ThemedText } from "../ThemedText";
import { uploadToFirebase } from "@/constants/firebaseService";
import { useAuthStore } from "@/store/auth";

type FileInputProps = {
  label?: string;
  loading: boolean;
  setLoading: Function;
  setImageLink: Function;
  onFileSelect?: (file: ImagePicker.ImagePickerAsset) => void;
};

export const FileUploadInput: React.FC<FileInputProps> = ({
  label,
  onFileSelect,
  loading,
  setLoading,
  setImageLink,
}) => {
  const [fileName, setFileName] = useState<string | null>(null);
  const { userProfile } = useAuthStore();

  const pickDocument = async (event?: GestureResponderEvent) => {
    try {
      // const result = await DocumentPicker.getDocumentAsync({ type: "*/*" });

      // if (result.assets && result.assets.length > 0) {
      //   const file = result.assets[0];
      //   setFileName(file.name);
      //   onFileSelect?.(file);
      // }

      let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });

      if (!result.canceled) {
        setLoading(true);
        const uploadResp = await uploadToFirebase(
          result.assets[0].uri,
          userProfile.firstName
        );
        if (uploadResp) {
          setLoading(false);
          setImageLink(uploadResp);
        }
        console.log("UPLOAD RESPONSE::::::", uploadResp);
        setLoading(false);
      }
    } catch (error) {
      console.log("Document pick error", error);
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {label && <ThemedText style={styles.label}>{label}</ThemedText>}

      <TouchableOpacity
        style={styles.inputArea}
        onPress={() => {
          if (loading) return;
          pickDocument();
        }}
        activeOpacity={0.7}
      >
        <View
          style={{
            width: 34,
            height: 34,
            backgroundColor: Colors["light"].softGray,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 9999,
          }}
        >
          <CloudAdd size={24} color={Colors["light"].borderGray} />
          {/* <AntDesign name="clouduploadoutlined" size={22} color="white"/> */}
        </View>
        <View
          style={{
            flexDirection: "row",
            gap: 2,
          }}
        >
          <ThemedText style={styles.boldText}>Click to upload </ThemedText>
          <ThemedText style={styles.normalText}>or drag and drop</ThemedText>
        </View>
        <ThemedText style={styles.normalText2}>
          SVG, PNG, JPG orGIF (max. 800x400px)
        </ThemedText>

        <View style={styles.orLine}>
          <View style={s.line} />
          <ThemedText style={s.or}>or</ThemedText>
          <View style={s.line} />
        </View>

        {loading ? (
          <View style={[styles.button, { opacity: 0.5 }]}>
            <ThemedText style={styles.buttonText}>Uploadng...</ThemedText>
          </View>
        ) : (
          <TouchableOpacity style={styles.button} onPress={pickDocument}>
            <ThemedText style={styles.buttonText}>Browse File</ThemedText>
          </TouchableOpacity>
        )}

        {fileName && (
          <ThemedText style={styles.fileName}>Selected: {fileName}</ThemedText>
        )}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    marginVertical: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 6,
    color: "#333",
  },
  inputArea: {
    borderWidth: 1,
    borderColor: "#aaa",
    borderStyle: "dashed",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f9f9f9",
  },
  boldText: {
    fontWeight: "bold",
    fontSize: 16,
    color: Colors["light"].primary,
  },
  normalText: {
    fontSize: 14,
    fontWeight: 400,
    color: "#555",
  },
  normalText2: {
    fontSize: 12,
    fontWeight: 400,
    color: Colors["light"].textLighter,
  },
  orLine: {
    marginTop: 20,
    marginBottom: 20,
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    gap: 8,
  },
  button: {
    marginTop: 6,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: Colors["light"].primary,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 14,
  },
  fileName: {
    marginTop: 12,
    fontSize: 12,
    color: "#444",
  },
});
