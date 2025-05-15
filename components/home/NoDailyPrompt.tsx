import { Colors } from "@/constants/Colors";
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
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

type PromptCardProps = {
  tag: string;
  error: string;
  backgroundColor?: string;
  tagStyle?: ViewStyle;
  tagTextStyle?: TextStyle;
  questionStyle?: TextStyle;
  containerStyle?: ViewStyle;
  backgroundImage?: ImageSourcePropType | string;
  imageStyle?: ImageStyle;
  onPress?: (event: GestureResponderEvent) => void;
};

export const NoDailyPromptCard: React.FC<PromptCardProps> = ({
  error,
  backgroundColor = "#9255D0",
  tagStyle,
  tagTextStyle,
  questionStyle,
  containerStyle,
  backgroundImage,
  imageStyle,
  tag,
  onPress,
}) => {
  return (
    <View style={[styles.card]}>
      <MaterialIcons
        style={{
          textAlign: "center",
        }}
        name="error"
        size={48}
        color={Colors["light"].borderGray}
      />
      <Text numberOfLines={3} style={[styles.error, questionStyle]}>
        {error}
      </Text>

      {tag && (
        <Text numberOfLines={3} style={[styles.tagText, questionStyle]}>
          {tag}
        </Text>
      )}

      <Image
        source={{ uri: backgroundImage as string }}
        style={[styles.bgImage, imageStyle]}
        resizeMode="contain"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 11,
    paddingVertical: 23,
    borderRadius: 20,
    width: "100%",
    minHeight: 147,
    alignSelf: "center",
    justifyContent: "center",
    overflow: "hidden",
    position: "relative",
    backgroundColor: Colors["light"].borderGrayLight,
  },
  tag: {
    color: Colors["light"].borderGray,
    alignSelf: "center",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 14,
  },
  tagText: {
    color: Colors["light"].borderGray,
    fontSize: 11,
    fontWeight: 300,
    textAlign: "center"
  },
  error: {
    fontSize: 24,
    textAlign: "center",
    fontWeight: "300",
    color: Colors["light"].borderGray,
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
