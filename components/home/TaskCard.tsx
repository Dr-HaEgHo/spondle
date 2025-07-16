import React from "react";
import {
  View,
  StyleSheet,
  Image,
  ViewStyle,
  TextStyle,
  ImageStyle,
  ImageSourcePropType,
  TouchableOpacity,
} from "react-native";
import { ThemedText } from "../ThemedText";
import { Colors } from "@/constants/Colors";

type Avatar = {
  uri: ImageSourcePropType;
};

type TodoCardProps = {
  tag?: string;
  date?: string;
  title: string;
  avatars?: Avatar[];
  containerStyle?: ViewStyle;
  tagStyle?: ViewStyle;
  tagTextStyle?: TextStyle;
  dateTextStyle?: TextStyle;
  titleStyle?: TextStyle;
  avatarStyle?: ImageStyle;
  onPress: () => void
};

export const TaskCard: React.FC<TodoCardProps> = ({
  tag = "Todo List",
  date = "12-05-2025",
  title,
  avatars = [], 
  containerStyle,
  tagStyle,
  tagTextStyle,
  dateTextStyle,
  titleStyle,
  avatarStyle,
  onPress
}) => {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.card, containerStyle]}>
      <View>
        {/* Tag and Date */}
        <View style={styles.header}>
          <View style={[styles.tag, tagStyle]}>
            <ThemedText style={[styles.tagText, tagTextStyle]}>{tag.toLowerCase()}</ThemedText>
          </View>
          {/* <ThemedText style={[styles.dateText, dateTextStyle]}>{date}</ThemedText> */}
        </View>
        {/* Title */}
        <ThemedText
          numberOfLines={3}
          ellipsizeMode="tail"
          style={[styles.title, titleStyle]}
        >
          {title}
        </ThemedText>
      </View>

      <View style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        {/* Avatars */}
      <View style={styles.avatars}>
        {avatars.map((avatar: any, index) => (
          <Image
            key={index}
            source={{uri: avatar.user.photoUrl}}
            style={[styles.avatar, avatarStyle]}
          />
        ))}
      </View>
      <ThemedText style={[styles.tagText, {color: Colors['light'].neutral600}]}>Due {date}</ThemedText>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({ 
  card: {
    backgroundColor: "#FFE6DB",
    paddingTop: 6,
    padding: 8,
    borderRadius: 20,
    width: "48%",
    aspectRatio: 165 / 141,
    maxHeight: 141,
    alignSelf: "center",
    justifyContent: "space-between",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
    alignItems: "center",
  },
  tag: {
    backgroundColor: "#F5C8B4",
    paddingHorizontal: 14.5,
    paddingVertical: 2.5,
    borderRadius: 12,
  },
  tagText: {
    color: "#B85A2B",
    fontWeight: "400",
    fontSize: 10,
    lineHeight: 12,
    textTransform: "capitalize"
  },
  dateText: {
    color: "#555",
    fontSize: 12,
  },
  title: {
    fontSize: 14,
    fontWeight: "400",
    color: "#FF4F00",
    lineHeight: 16

    // marginBottom:,
  },
  avatars: {
    flexDirection: "row",
    gap: 8,
  },
  avatar: {
    width: 25,
    height: 25,
    borderRadius: 18,
  },
});
