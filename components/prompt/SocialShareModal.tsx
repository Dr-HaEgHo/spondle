import React from "react";
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  Linking,
  TextInput,
  StyleSheet,
  Image,
  ToastAndroid,
  Alert,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "@/constants/Colors";
import * as Clipboard from "expo-clipboard";

interface SocialShareModalProps {
  visible: boolean;
  onClose: () => void;
  shareTitle: string;
  shareLink: string;
}

const platforms = [
  {
    name: "X",
    url: "https://twitter.com/intent/tweet?url=",
    icon: require("@/assets/icons/x.png"),
    color: "#000000",
    bg: "#f7f7f7",
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/sharer/sharer.php?u=",
    icon: require("@/assets/icons/fb.png"),
    color: "#1877f2",
    bg: "#E8F1FE",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/",
    icon: require("@/assets/icons/ig.png"),
    color: "#9747FF",
    bg: "#EBDCFE",
  }, // Instagram doesn’t support direct sharing
  {
    name: "WhatsApp",
    url: "https://api.whatsapp.com/send?text=",
    icon: require("@/assets/icons/wa.png"),
    color: "#25D366",
    bg: "#E9FBF0",
  },
];

export const SocialShareModal: React.FC<SocialShareModalProps> = ({
  visible,
  onClose,
  shareTitle,
  shareLink,
}) => {
  const handleShare = (platform: any) => {
    const url = platform.url + encodeURIComponent(shareLink);
    Linking.openURL(url);
  };

  const copyToClipboard = async (link:string) => {
    await Clipboard.setStringAsync(link);

    if(!link || link === ""){
      return
    }

    if (Platform.OS === "android") {
      ToastAndroid.show("Link copied to clipboard!", ToastAndroid.SHORT);
    } else {
      Alert.alert("Copied", "Link copied to clipboard!");
    }
  };

  return (
    <Modal visible={visible} animationType="fade" transparent>
      <View style={styles.overlay}>
        <View style={styles.container}>
          {/* Close Button */}
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Ionicons name="close" size={18} color="#fff" />
          </TouchableOpacity>

          {/* Title */}
          <View style={styles.titleContainer}>
            <View style={styles.iconContainer}>
              <Image
                source={require("@/assets/icons/parentcoBlock.png")}
                style={{
                  width: 16,
                  height: 16,
                  resizeMode: "contain",
                }}
              />
            </View>
            <Text style={styles.title}>{shareTitle}</Text>
          </View>

          {/* Social Icons */}
          <View style={styles.socialContainer}>
            {platforms.map((platform, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => handleShare(platform)}
                style={styles.socialButton}
              >
                <View
                  style={{
                    backgroundColor: platform.bg,
                    width: 42,
                    height: 42,
                    borderRadius: 99,
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 5,
                  }}
                >
                  <Image
                    source={platform.icon}
                    style={{
                      width: 16,
                      height: 16,
                      resizeMode: "contain",
                    }}
                  />
                </View>
                <Text style={[styles.socialText, { color: platform.color }]}>
                  {platform.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Link Input */}
          <View style={styles.linkContainer}>
            <TextInput
              value={shareLink}
              editable={false}
              style={styles.linkInput}
            />
            <TouchableOpacity
              onPress={() => {
                // Copy to clipboard
                copyToClipboard(shareLink)
                // Optional: Install expo-clipboard for better support
                // Linking.openURL(shareLink);
              }}
            >
              <Image
                source={require("@/assets/icons/shareicon.png")}
                style={{
                  width: 16,
                  height: 16,
                  resizeMode: "contain",
                }}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    backgroundColor: "#fff",
    width: "79%",
    padding: 20,
    borderRadius: 4,
    alignItems: "center",
    position: "relative",
  },
  closeButton: {
    position: "absolute",
    height: 20,
    width: 20,
    top: 5,
    right: 5,
    backgroundColor: "#737373",
    borderRadius: 99,
    alignItems: "center",
    justifyContent: "center",
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
    width: "100%",
  },
  iconContainer: {
    backgroundColor: Colors["light"].primary,
    height: 30,
    width: 34,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 6,
    marginRight: 10,
  },
  title: {
    fontSize: 9.4,
    fontWeight: "400",
    color: "#888",
    fontFamily: "Roboto",
    width: 200,
    flexWrap: "wrap",
  },
  socialContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginVertical: 15,
  },
  socialButton: {
    alignItems: "center",
    flex: 1,
  },
  socialText: {
    fontSize: 8,
    color: "#333",
    marginTop: 4,
    fontFamily: "Roboto",
  },
  linkContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderColor: "#f4f4f4",
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 8,
    marginTop: 10,
    width: "100%",
  },
  linkInput: {
    flex: 1,
    color: "#8D9CA5",
    fontSize: 14,
  },
});
