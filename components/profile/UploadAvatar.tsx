import React, { FC, useState } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet, Platform, ViewStyle } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Button } from "../ui/Button";
import { Colors } from "@/constants/Colors";

interface props {
  containerStyles?: ViewStyle
}

const UploadAvatar :FC<props> = ({
  containerStyles
}) => {
  const [image, setImage] = useState<string | null>(null);

  const pickImage = async () => {
    // Request permission
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permissionResult.granted === false) {
      alert("Permission to access camera roll is required!");
      return;
    }

    // Launch picker
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled && result.assets?.length > 0) {
      setImage(result.assets[0].uri);
    }
  };

  return (
    <View style={[styles.container, containerStyles]}>
      <Image
        source={
          image
            ? { uri: image }
            : require('@/assets/images/emily.png') // fallback image
        }
        style={styles.avatar}
      />

      <View style={styles.textBlock}>
        <Text style={styles.title}>Profile Picture</Text>
        <Text style={styles.subtitle}>PNG, JPEG UNDER 10MB</Text>
        <Button
          title="Upload new picture"
          fullWidth={false}
          variant="outline"
          onPress={pickImage}
          textStyle={{
            fontWeight : 500,
            fontSize: 12,
            color: Colors['light'].profileTitle
          }}
          buttonStyle={{
            borderColor: Colors["light"].borderGray,
            paddingVertical: 8,
            paddingHorizontal: 13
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
    color: "#1F2937", // Tailwind slate-800
  },
  subtitle: {
    fontSize: 10,
    color: "#6B7280", // Tailwind gray-500
    marginTop: 8,
    marginBottom: 10
  },
  button: {
    borderWidth: 1,
    borderColor: "#D1D5DB", // Tailwind gray-300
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
