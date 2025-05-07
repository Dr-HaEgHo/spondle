import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { Button } from "./Button";
import { Colors } from "@/constants/Colors";

type EmptyStateProps = {
  title?: string;
  subtitle?: string;
  imageUrl?: string;
  actionLabel?: string;
  onActionPress?: () => void;
};
  
const EmptyState: React.FC<EmptyStateProps> = ({
  title = "Oops!",
  subtitle = "There’s nothing to show here yet.",
  imageUrl = "https://cdn-icons-png.flaticon.com/128/14906/14906130.png", // default empty state image
  actionLabel,
  onActionPress,
}) => {
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: imageUrl }}
        style={styles.image}
        resizeMode="contain"
      />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>

      {actionLabel && onActionPress && (
        <Button
          title={actionLabel}
          buttonStyle={{
            alignSelf: "center",
            borderRadius: 99,
            paddingVertical: 10
          }}
          onPress={() => {
            onActionPress();
          }}
        />
      )}
    </View>
  );
};

export default EmptyState;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#fff",
  },
  image: {
    width: 100,
    height: 100,
    marginBottom: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 2,
    textAlign: "center",
    color: Colors['light'].borderGray,
  },
  subtitle: {
    fontSize: 14,
    color: Colors['light'].borderGray,
    textAlign: "center",
    marginBottom: 18,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});
