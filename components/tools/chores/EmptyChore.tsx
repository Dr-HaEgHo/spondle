import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { Colors } from "@/constants/Colors";
import { Button } from "@/components/ui/Button";
import { ThemedText } from "@/components/ThemedText";

const empty = require("@/assets/icons/empty-chore.png");

type EmptyChoreProps = {
  title?: string;
  subtitle?: string;
  imageUrl?: string;
  actionLabel?: string;
  onActionPress?: () => void;
};

const EmptyChore: React.FC<EmptyChoreProps> = ({
  title = "No task available to show",
  subtitle = "",
  imageUrl = "https://cdn-icons-png.flaticon.com/128/14906/14906130.png", // default empty state image
  actionLabel,
  onActionPress,
}) => {
  return (
    <View style={styles.container}>
      <View style={[styles.header]}></View>

      <View
        style={{
          alignItems: "center",
          flex: 1,
          justifyContent: "center",
          padding: 24,
        }}
      >
        <Image source={empty} style={styles.image} resizeMode="contain" />
        <ThemedText style={styles.title}>{title}</ThemedText>
        {/* <Text style={styles.subtitle}>{subtitle}</Text> */}

        {actionLabel && onActionPress && (
          <Button
            title={actionLabel}
            buttonStyle={{
              alignSelf: "center",
              margin: 0,
              borderRadius: 99,
              paddingVertical: 0,
              backgroundColor: Colors['light'].chorePurple

            }}
            textStyle={{
              lineHeight: 40,
              fontSize: 14
            }}
            onPress={() => {
              onActionPress();
            }}
          />
        )}
      </View>
    </View>
  );
};

export default EmptyChore;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  image: {
    width: 57,
    height: 63,
    marginBottom: 8,
  },
  title: {
    fontSize: 12,
    fontWeight: 700,
    marginBottom: 6,
    textAlign: "center",
    color: Colors["light"].emptyHeader,
  },
  subtitle: {
    fontSize: 12,
    color: Colors["light"].emptySubheader,
    backgroundColor: Colors["light"].emptySubheader,
    textAlign: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  header: {
    paddingHorizontal: 24,
    marginBottom: 33,
    backgroundColor: "#EFE2FF",
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    height: 60,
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
});
