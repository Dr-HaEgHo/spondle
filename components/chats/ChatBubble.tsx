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

const sent = require("@/assets/icons/delivered.png");
const pending = require('@/assets/icons/pending.png')
const failed = require('@/assets/icons/failed.png')

type MessageBubbleProps = {
  message: string;
  avatar: ImageSourcePropType;
  onPressEmoji?: () => void;
  containerStyle?: ViewStyle;
  messageStyle?: TextStyle;
  emojiWrapper?: ViewStyle;
  bubbleStyle?: ViewStyle;
  emoji?: TextStyle;
  sender: "me" | "partner";
  status?: "pending" | "failed" | "delivered";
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
  status,
}) => {
  const { chatTheme, chat } = useContext(GlobalContext);

  return (
    <>
      {sender === "me" ? (
        <View style={[styles.wrapper, containerStyle]}>
          <View style={[styles.bubbleRow]}>
            <View style={[styles.bubble, bubbleStyle]}>
              <ThemedText style={[styles.messageText, messageStyle]}>{message}</ThemedText>
            </View>
            {/* <Image source={avatar} style={styles.avatar} /> */}
          </View>
          {status === "pending" && (
            <View style={styles.statusWrapper}>
              <Image
                source={pending}
                style={{
                  width: 18,
                  height: 18,
                  resizeMode: "contain",
                }}
              />
              <ThemedText style={styles.statusPending}>Pending</ThemedText>
            </View>
          )}
          {status === "delivered" && (
            <View style={styles.statusWrapper}>
              <Image
                source={sent}
                style={{
                  width: 18,
                  height: 18,
                  resizeMode: "contain",
                }}
              />
              <ThemedText style={styles.status}>Delivered</ThemedText>
            </View>
          )}
          {status === "failed" && (
            <View style={styles.statusWrapper}>
              <Image
                source={failed}
                style={{
                  width: 18,
                  height: 18,
                  resizeMode: "contain",
                }}
              />
              <ThemedText style={styles.statusFailed}>Failed</ThemedText>
            </View>
          )}

          {/* <TouchableOpacity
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
          </TouchableOpacity> */}
        </View>
      ) : (
        <View
          style={[
            styles.wrapper,
            containerStyle,
            {
              marginLeft: 0,
            },
          ]}
        >
          <View
            style={[
              styles.bubbleRow,
              {
                flexDirection: "row-reverse",
              },
            ]}
          >
            <View
              style={[
                styles.bubble,
                bubbleStyle,
                {
                  backgroundColor: "#F3F4F6",
                  borderBottomLeftRadius: 0,
                  borderBottomRightRadius: 20,
                },
              ]}
            >
              <ThemedText style={[styles.messageText, messageStyle]}>{message}</ThemedText>
            </View>
            {/* <Image
              source={avatar}
              style={[
                styles.avatar,
                {
                  marginLeft: 0,
                  marginRight: 8,
                },
              ]}
            /> */}
          </View>

          {/* <TouchableOpacity
            style={[
              styles.emojiButton,
              emojiWrapper,
              {
                alignSelf: "flex-end",
                borderColor: "#9CA3AF",
              },
            ]}
            onPress={onPressEmoji}
          >
            <FontAwesome6
              name="face-smile"
              size={16}
              style={[styles.emoji, emoji, { color: "#9CA3AF" }]}
            />
            <ArrowDown2 size={16} color={"#9CA3AF"} />
          </TouchableOpacity> */}
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginTop: 2,
    marginBottom: 12,
    width: "66%",
    marginLeft: "auto",
    pointerEvents: "none"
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
    lineHeight: 12,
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
  statusWrapper: {
    flexDirection: "row",
    gap: 2,
  },
  status: {
    color: Colors["light"].delivered,
    fontWeight: 400,
    fontSize: 10,
  },
  statusPending: {
    color: Colors["light"].pending,
    fontWeight: 400,
    fontSize: 10,
  },
  statusFailed: {
    color: Colors["light"].failed,
    fontWeight: 400,
    fontSize: 10,
  },
});
