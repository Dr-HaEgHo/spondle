import { Colors } from "@/constants/Colors";
import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

type ListItem = {
  id?: number;
  type?: "message" | "tool" | "prompt";
  title?: string;
  subtitle?: string;
  timestamp?: string;
  unreadCount?: number;
  tag?: string;
  icon?: any; // image source (local or remote)
};

interface Props {
  item: any;
}

const MessageCard: React.FC<Props> = ({ item }) => {

  console.log("THIS IS THE MESSAGE OBJECT:::::", item)

  return (
    <View style={msgStyles.container}>
      <View style={msgStyles.imageView}>
        <View style={msgStyles.indicator}>
        </View>
        <Image source={item.icon} style={msgStyles.icon} />
      </View>

      <View style={msgStyles.content}>
        {/* Tag and Timestamp Row */}

        <View style={{ flexDirection: "row", flex:1, justifyContent: "space-between" }}>
          <View style={{ width: "90%" }}>
            {/* Title */}
            <Text style={msgStyles.title} numberOfLines={2} ellipsizeMode="tail">
              {item?.room?.name}
            </Text>

            {/* Subtitle */}
            <Text
              style={msgStyles.subtitle}
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {item?.latestMessage?.content}
            </Text>
          </View>
          <View style={msgStyles.headerRow}>
            <Text style={msgStyles.timestamp}>{item.timestamp}</Text>
            {/* Unread badge */}
            {item.unreadCount === undefined || item.unreadCount === null || item.unreadCount === 0 || item.unreadCount === "0" ? (<></>) : (
              <View style={msgStyles.badge}>
                <Text style={msgStyles.badgeText}>{item.unreadCount}</Text>
              </View>
            )}
          </View>
        </View>
      </View>
    </View>
  );
};

export default MessageCard;

export const msgStyles = StyleSheet.create({
  container: {
    flexDirection: "row",
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: "center",
    borderBottomWidth: 0.5,
    borderBottomColor: "#eee",
    flex:1
  },
  imageView: {
    width: 32,
    height: 32,
    overflow: "hidden",
    marginRight: 19,
    position: "relative",
    // backgroundColor: Colors["light"].neutral50,
  },
  indicator:{
    width: 9,
    height: 9,
    borderRadius: 40,
    borderWidth: 1.5,
    borderColor: Colors["light"].background,
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: Colors["light"].primary,
    zIndex: 999
  },
  icon: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
    borderRadius: 999,
    backgroundColor: Colors["light"].neutral100,
  },
  content: {
    flex: 1,
    minWidth: 0,
  },
  headerRow: {
    // flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    gap: 8,
    marginBottom: 4,
  },
  tag: {
    backgroundColor: "#FFEFE6",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    marginRight: 8,
    maxWidth: "70%",
  },
  tagText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#FF5C00",
  },
  timestamp: {
    fontSize: 12,
    color: "#999",
    alignSelf: "flex-end",
    textAlign: "right",
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1C1C1E",
    lineHeight: 24,
    
  },
  subtitle: {
    fontSize: 14,
    color: "#6E6E73",
    marginTop: 2,
  },
  badge: {
    backgroundColor: "#FF3B30",
    width: 16,
    height: 16,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 8,
  },
  badgeText: {
    color: "white",
    fontWeight: "700",
    fontSize: 12,
  },
});
