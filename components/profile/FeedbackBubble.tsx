import { ArrowDown, ArrowDown2, Smileys } from "iconsax-react-native";
import { useContext } from "react";
import {
  View,
  StyleSheet,
  Image,
  TouchableOpacity,
  ImageSourcePropType,
  ViewStyle,
  TextStyle,
} from "react-native";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { chatThemes, Colors } from "@/constants/Colors";
import { GlobalContext } from "@/context/context";
import { ThemedText } from "../ThemedText";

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

export const FeedbackBubble: React.FC<MessageBubbleProps> = ({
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
            <View style={[styles.bubble, bubbleStyle, {backgroundColor: chatThemes[4].icon}]}>
              <ThemedText style={{
                color: "white",
                fontSize: 12,
                fontWeight: 400
              }}>{message}</ThemedText>
            </View>
            {/* <Image source={avatar} style={styles.avatar} /> */}
          </View>

         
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
              backgroundColor: "#FEF4EF",
              borderBottomLeftRadius: 0,
              borderBottomRightRadius: 20,
              }]}>
              <ThemedText style={[styles.messageText, messageStyle]}>{message}</ThemedText>
            </View>
            <View style={[styles.avatar, {
              marginLeft: 0,
              marginRight: 8,
            }]}>
              <ThemedText style={{
                fontSize: 18,
                fontWeight: 600,
                 color: "#FFD4BE"
              }}>M</ThemedText>
            </View>
          </View>

         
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
    color: "white",
    fontSize: 12,
    lineHeight: 15,
    fontWeight: 400,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 20,
    marginLeft: 8,
    backgroundColor: Colors['light'].primary,
    alignItems: "center",
    justifyContent: "center"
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
