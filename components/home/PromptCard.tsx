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
} from "react-native";

type PromptCardProps = {
  tag?: string;
  question: string;
  backgroundColor?: string;
  tagStyle?: ViewStyle;
  tagTextStyle?: TextStyle;
  questionStyle?: TextStyle;
  containerStyle?: ViewStyle;
  backgroundImage?: ImageSourcePropType;
  imageStyle?: ImageStyle;
};

export const PromptCard: React.FC<PromptCardProps> = ({
  tag = "Family Bonding",
  question,
  backgroundColor = "#9255D0",
  tagStyle,
  tagTextStyle,
  questionStyle,
  containerStyle,
  backgroundImage,
  imageStyle,
}) => {
  return (
    <View style={[styles.card, { backgroundColor }, containerStyle]}>
      <View style={[styles.tag, tagStyle]}>
        <Text style={[styles.tagText, tagTextStyle]}>{tag}</Text>
      </View>

      <Text style={[styles.question, questionStyle]}>{question}</Text>

      {backgroundImage && (
        <Image
          source={backgroundImage}
          style={[styles.bgImage, imageStyle]}
          resizeMode="contain"
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 16,
    paddingBottom: 23,
    borderRadius: 20,
    width: "100%",
    // maxWidth: 320,
    alignSelf: "center",
    overflow: "hidden",
    position: "relative",
  },
  tag: {
    backgroundColor: "#B07CDB",
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 12,
    marginBottom: 10,
  },
  tagText: {
    color: "#fff",
    fontSize: 11,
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
    bottom: 0,
    right: 0,
    width: 80,
    height: 80,
    opacity: 0.3,
  },
});
