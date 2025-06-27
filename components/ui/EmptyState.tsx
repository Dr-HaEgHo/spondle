import React from "react";
import { View, StyleSheet, Image, TouchableOpacity } from "react-native";
import { Button } from "./Button";
import { Colors } from "@/constants/Colors";
import { ThemedText } from "../ThemedText";


const empty = require('@/assets/icons/empty.png')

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
        source={empty}
        style={styles.image}
        resizeMode="contain"
      />
      <ThemedText style={styles.title}>{title}</ThemedText>
      <ThemedText style={styles.subtitle}>{subtitle}</ThemedText>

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
    // backgroundColor: "yellow",
  },
  image: {
    width: 57,
    height: 63,
    marginBottom: 16,
  },
  title: {
    fontSize: 12,
    fontWeight:300,
    marginBottom: 4,
    textAlign: "center",
    color: Colors['light'].emptyHeader,
    lineHeight: 12,
    // backgroundColor: "red",
  },
  subtitle: {
    fontSize: 12,
    color: Colors['light'].emptySubheader,
    textAlign: "center",
    // lineHeight: 14,
    marginBottom: 12,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 12,
  },
});
