import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "@/constants/Colors";
import { ThemedText } from "@/components/ThemedText";

type Props = {
  name: string;
  label: string;
  selected: boolean;
  photoUrl: string;
  onPress: () => void;
};

export const SelectableUserItem: React.FC<Props> = ({
  name,
  label = "Spouse",
  selected,
  photoUrl,
  onPress,
}) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      {/* Avatar */}
      <View style={styles.avatar} >
        <Image source={{uri: photoUrl}} style={styles.image} />
      </View>

      {/* Name Section */}
      <View style={styles.textContainer}>
        <ThemedText style={styles.label}>{label}</ThemedText>
        <ThemedText style={styles.name}>{name}</ThemedText>
      </View>

      {/* Checkbox */}
      <View style={[styles.checkbox, selected && styles.checkboxSelected]}>
        {selected && (
          <Ionicons name="checkmark" size={10} color="#7c3aed" />
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    // paddingHorizontal: 16,
    justifyContent: "space-between",
  },
  avatar: {
    width: 24,
    height: 24,
    borderRadius: 18,
    backgroundColor: "#ccc",
    marginRight: 12,
    overflow: "hidden"
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
  },
  textContainer: {
    flex: 1,
  },
  label: {
    fontWeight: "600",
    color: "#000",
    fontSize: 12,
    lineHeight: 12
  },
  name: {
    fontSize: 10,
    color: Colors['light'].neutral500, // gray-500
    textTransform: "capitalize",
  },
  checkbox: {
    width: 15,
    height: 15,
    borderRadius: 6,
    borderWidth: 0.68,
    borderColor: "#a78bfa", // purple-400
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxSelected: {
    backgroundColor: "#f3e8ff", // light purple
    borderColor: "#7c3aed", // purple-600
  },
});
