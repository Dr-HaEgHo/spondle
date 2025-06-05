import React, { ReactNode } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ViewStyle,
} from "react-native";
import { Colors } from "@/constants/Colors";
import { Button } from "@/components/ui/Button";

const empty = require("@/assets/icons/empty-chore.png");

type EmptyChoreProps = {
  children: ReactNode;
  containerStyles?: ViewStyle;
  headerStyles?: ViewStyle;
};

const EmptyShoppingList: React.FC<EmptyChoreProps> = ({
  children,
  containerStyles,
  headerStyles
}) => {
  return (
    <View style={styles.container}>
      <View style={[styles.header, headerStyles]}></View>
      <View
        style={[
          containerStyles,
        ]}
      >
        {children}
      </View>
    </View>
  );
};

export default EmptyShoppingList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  header: {
    paddingHorizontal: 24,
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
