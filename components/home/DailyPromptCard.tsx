import React from "react";
import {
  View,
  StyleSheet,
  Image,
  ImageSourcePropType,
  ViewStyle,
  TextStyle,
  ImageStyle,
  TouchableOpacity,
  GestureResponderEvent,
} from "react-native";
import { ThemedText } from "../ThemedText";

type PromptCardProps = {
  tag?: string;
  question?: string;
  backgroundColor?: string;
  tagStyle?: ViewStyle;
  tagTextStyle?: TextStyle;
  questionStyle?: TextStyle;
  containerStyle?: ViewStyle;
  backgroundImage?: ImageSourcePropType | string;
  imageStyle?: ImageStyle;
  onPress?: (event: GestureResponderEvent) => void;
};

export const DailyPromptCard: React.FC<PromptCardProps> = ({
  tag = "Family Bonding",
  question,
  backgroundColor = "#9255D0",
  tagStyle,
  tagTextStyle,
  questionStyle,
  containerStyle,
  backgroundImage,
  imageStyle,
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor }, containerStyle]}
      activeOpacity={0.9}
      onPress={onPress}
    >
      <View style={[styles.tag, tagStyle]}>
        <ThemedText style={[styles.tagText, tagTextStyle]}>{tag}</ThemedText>
      </View>

      <ThemedText numberOfLines={3} style={[styles.question, questionStyle]}>{question}</ThemedText>

      {backgroundImage && (
        <Image
          source={{uri: backgroundImage as string}}
          style={[styles.bgImage, imageStyle]}
          resizeMode="contain"
        />
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 11,
    paddingTop: 7,
    paddingBottom: 23,
    borderRadius: 20,
    width: "100%",
    alignSelf: "center",
    overflow: "hidden",
    position: "relative",
  },
  tag: {
    backgroundColor: "#BB91F3",
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 2.5,
    borderRadius: 40,
    marginBottom: 19,
  },
  tagText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "500",
  },
  question: {
    fontSize: 22,
    color: "#fff",
    fontWeight: "600",
    maxWidth: "60%",
  },
  bgImage: {
    position: "absolute",
    bottom: -20,
    right: -10,
    width: 97,
    height: 99,
    opacity: 1,
  },
});
