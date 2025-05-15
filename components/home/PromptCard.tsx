import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ImageSourcePropType,
  ViewStyle,
  TextStyle,
  ImageStyle,
  TouchableOpacity,
  GestureResponderEvent,
} from "react-native";

type PromptCardProps = {
  tag?: string;
  question: string;
  backgroundColor?: string;
  tagStyle?: ViewStyle;
  tagTextStyle?: TextStyle;
  questionStyle?: TextStyle;
  containerStyle?: ViewStyle;
  backgroundImage?: ImageSourcePropType | string;
  imageStyle?: ImageStyle;
  onPress?: (event: GestureResponderEvent) => void;
};

export const PromptCard: React.FC<PromptCardProps> = ({
  tag = "Open ended reflections",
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
        <Text style={[styles.tagText, tagTextStyle]}>{tag}</Text>
      </View>

      <Text numberOfLines={3} style={[styles.question, questionStyle]}>{question}</Text>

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
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 14,
  },
  tagText: {
    color: "#fff",
    fontSize: 7,
    fontWeight: "500",
  },
  question: {
    fontSize: 24,
    color: "#fff",
    fontWeight: "300",
    maxWidth: "55%",
  },
  bgImage: {
    position: "absolute",
    bottom: -20,
    right: -10,
    width: 77,
    height: 79,
    opacity: 1,
  },
});
