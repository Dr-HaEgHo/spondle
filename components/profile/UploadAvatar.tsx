import { FC, useState } from "react";
import {
  View,
  Image,
  TouchableOpacity,
  StyleSheet,
  Platform,
  ViewStyle,
  ActivityIndicator,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Button } from "../ui/Button";
import { Colors } from "@/constants/Colors";
import { uploadToFirebase } from "@/constants/firebaseService";
import { useAuthStore } from "@/store/auth";
import { MediaTypeOptions } from "expo-image-picker";
import { ThemedText } from "../ThemedText";

interface props {
  containerStyles?: ViewStyle;
  imageLink: string;
  setImageLink: Function;
  loading: boolean;
  setLoading: Function;
}

const UploadAvatar: FC<props> = ({ containerStyles, imageLink, setImageLink, loading, setLoading }) => {
  // const [image, setImage] = useState<string | null>(null);
  // const [loading, setLoading] = useState<boolean>(false);
  const { userProfile } = useAuthStore();

  const pickImage = async () => {
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    console.log("PICK IMAGE RESULT:::::::", result);

    if (!result.canceled) {
      setLoading(true);
      const uploadResp = await uploadToFirebase(
        result.assets[0].uri,
        userProfile.firstName
      );
      console.log("UPLOAD RESPONSE::::::", uploadResp);
      setImageLink(uploadResp);
      setLoading(false);
    }
  };

  // const takePhoto = async () => {
  //   try {
  //     const cameraResp = await ImagePicker.launchCameraAsync({
  //       allowsEditing: true,
  //       mediaTypes: ImagePicker.MediaTypeOptions.Images,
  //       quality: 1,
  //     });

  //     if (!cameraResp.canceled) {
  //       const { uri } = cameraResp.assets[0];
  //       console.log(uri)
  //       // const fileName = uri.split("/").pop();
  //       setLoading(true)
  //       const uploadResp = await uploadToFirebase(uri, userProfile.firstName);
  //       console.log("uploadResp",uploadResp);

  //       // updateImage(uploadResp as string)
  //       setLoading(false)

  //     }
  //   } catch (e) {
  //     console.log(e)
  //   }
  // };

  return (
    <View style={[styles.container, containerStyles]}>
      <View
        style={{
          position: "relative",
          height: 40,
          width: 40,
        }}
      >
        {loading === true && (
          <ActivityIndicator
            style={{
              position: "absolute",
              zIndex: 9999,
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "100%",
              height: "100%",
              backgroundColor: "rgba(255, 255, 255, 0.6)"
            }}
          />
        )}
        <Image
          source={
            imageLink ? { uri: imageLink } : require("@/assets/images/emily.png") // fallback image
          }
          style={styles.avatar}
        />
      </View>

      <View style={styles.textBlock}>
        <ThemedText style={styles.title}>Profile Picture</ThemedText>
        <ThemedText style={styles.subtitle}>PNG, JPEG UNDER 10MB</ThemedText>
        <Button
          title="Upload new picture"
          fullWidth={false}
          variant="outline"
          onPress={pickImage}
          textStyle={{
            fontWeight: 500,
            fontSize: 12,
            color: Colors["light"].neutral600,
          }}
          buttonStyle={{
            borderColor: Colors["light"].neutral300,
            backgroundColor: Colors["light"].neutral200,
            paddingVertical: 8,
            paddingHorizontal: 13,
          }}
        />
      </View>
    </View>
  );
};

export default UploadAvatar;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-start",
    padding: 20,
    gap: 20,
    flexWrap: "wrap",
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 64,
  },
  textBlock: {
    flex: 1,
  },
  title: {
    fontWeight: "bold",
    fontSize: 14,
    lineHeight: 16,
    color: "#1F2937", // Tailwind slate-800
  },
  subtitle: {
    fontSize: 10,
    lineHeight: 12,
    color: "#6B7280", // Tailwind gray-500
    marginTop: 8,
    marginBottom: 10,
  },
  button: {
    borderWidth: 1,
    borderColor: Colors['light'].neutral300, // Tailwind gray-300
    backgroundColor: Colors['light'].neutral300, // Tailwind gray-300
    paddingHorizontal: 16,
    paddingVertical: Platform.OS === "ios" ? 10 : 8,
    borderRadius: 24,
    marginTop: Platform.OS === "ios" ? 0 : 10,
  },
  buttonText: {
    color: "#374151", // Tailwind gray-700
    fontSize: 14,
  },
});
