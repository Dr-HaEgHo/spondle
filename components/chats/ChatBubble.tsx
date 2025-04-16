import { ArrowDown, ArrowDown2, Smileys } from "iconsax-react-native";
import React, { useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ImageSourcePropType,
  ViewStyle,
  TextStyle,
} from "react-native";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { chatThemes } from "@/constants/Colors";
import { GlobalContext } from "@/context/context";

type MessageBubbleProps = {
  message: string;
  avatar: ImageSourcePropType;
  onPressEmoji?: () => void;
  containerStyle?: ViewStyle;
  messageStyle?: TextStyle;
  emojiWrapper?: ViewStyle;
  bubbleStyle?: ViewStyle;
  emoji?: TextStyle;
  sender: string //"me" | "partner";
};

export const ChatBubble: React.FC<MessageBubbleProps> = ({
  message,
  avatar,
  onPressEmoji,
  containerStyle,
  messageStyle,
  emojiWrapper,
  emoji,
  bubbleStyle,
  sender,
}) => {

    const { chatTheme, chat } = useContext(GlobalContext);
  

  return (
    <>
      {sender === "me" ? (
        <View style={[styles.wrapper, containerStyle]}>
          <View
            style={[
              styles.bubbleRow,
            ]}
          >
            <View style={[styles.bubble, bubbleStyle, {backgroundColor: chatThemes[chatTheme].bubble}]}>
              <Text style={[styles.messageText, messageStyle]}>{message}</Text>
            </View>
            <Image source={avatar} style={styles.avatar} />
          </View>

          <TouchableOpacity
            style={[styles.emojiButton, emojiWrapper]}
            onPress={onPressEmoji}
          >
            <FontAwesome6
              name="face-smile"
              size={16}
              style={[styles.emoji, emoji]}
            />
            <ArrowDown2
              size={16}
              color={emoji ? (emoji?.color as string) : "#9255D0"}
            />
          </TouchableOpacity>
        </View>
      ) : (
        <View style={[styles.wrapper, containerStyle, {
          marginLeft: 0,
        }]}>
          <View
            style={[
              styles.bubbleRow,
              {
                flexDirection: "row-reverse",
              },
            ]}
          >
            <View style={[styles.bubble, bubbleStyle, {
              backgroundColor: "#F3F4F6",
              borderBottomLeftRadius: 0,
              borderBottomRightRadius: 20,
              }]}>
              <Text style={[styles.messageText, messageStyle]}>{message}</Text>
            </View>
            <Image source={avatar} style={[styles.avatar, {
              marginLeft: 0,
              marginRight: 8,
            }]} />
          </View>

          <TouchableOpacity
            style={[styles.emojiButton, emojiWrapper, {
              alignSelf: "flex-end",
              borderColor: "#9CA3AF"
            }]}
            onPress={onPressEmoji}
          >
            <FontAwesome6
              name="face-smile"
              size={16}
              style={[styles.emoji, emoji, {color:"#9CA3AF"}]}
              
            />
            <ArrowDown2
              size={16}
              color={"#9CA3AF"}
            />
          </TouchableOpacity>
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginTop: 20,
    width: "76%",
    marginLeft: "auto",
    // backgroundColor: "yellow"
  },
  bubbleRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "flex-end",
    // backgroundColor: "green"
  },
  bubble: {
    backgroundColor: "#E8D5FB",
    borderTopLeftRadius: 20,
    borderBottomLeftRadius: 20,
    borderTopRightRadius: 20,
    // borderBottomRightRadius: 20,
    paddingVertical: 14,
    paddingHorizontal: 16,
    flex: 1,
  },
  messageText: {
    color: chatThemes[0].bubbleText,
    fontSize: 12,
    fontWeight: 400,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginLeft: 8,
    borderWidth: 3,
    borderColor: "#D1D5DB",
  },
  emojiButton: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#9255D0",
    paddingHorizontal: 2,
    paddingVertical: 2,
    borderRadius: 30,
    alignSelf: "flex-start",
    marginTop: 7,
    gap: 4,
  },
  emoji: {
    fontSize: 16,
    color: "#9255D0",
  },
  chevron: {
    fontSize: 16,
    color: "#9255D0",
    marginTop: 1,
  },
});
