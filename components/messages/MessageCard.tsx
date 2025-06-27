import { Colors } from "@/constants/Colors";
import React from "react";
import { View, Image, StyleSheet } from "react-native";
import { ThemedText } from "../ThemedText";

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

  // console.log("THIS IS THE MESSAGE OBJECT:::::", item)

  return (
    <View style={msgStyles.container}>
      <View style={msgStyles.imageView}>
        <View style={msgStyles.indicator}>
        </View>
        <Image source={item.icon} style={msgStyles.icon} />
      </View>

      <View style={msgStyles.content}>
        {/* Tag and Timestamp Row */}

        <View style={{ flexDirection: "row", flex: 1, justifyContent: "space-between" }}>
          <View style={{flex:1,  }}>
            {/* Title */}
            <ThemedText style={msgStyles.title} numberOfLines={2} ellipsizeMode="tail">
              {item?.room?.name}
            </ThemedText>

            {/* Subtitle */}
            <ThemedText
              style={msgStyles.subtitle}
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {item?.latestMessage?.content} 
            </ThemedText>
          </View>
          <View style={msgStyles.headerRow}>
            <ThemedText style={msgStyles.timestamp}>{item.timestamp}</ThemedText>
            {/* Unread badge */}
            {item.unreadCount === undefined || item.unreadCount === null || item.unreadCount === 0 || item.unreadCount === "0" ? (<></>) : (
              <View style={msgStyles.badge}>
                <ThemedText style={msgStyles.badgeText}>{item.unreadCount}</ThemedText>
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
  },
  imageView: {
    width: 32,
    height: 32,
    overflow: "hidden",
    marginRight: 19,
    position: "relative",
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
    fontSize: 10,
    color: "#999",
    textAlign: "right",
    lineHeight: 14,
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1C1C1E",
    lineHeight: 16,
    
  },
  subtitle: {
    fontSize: 10,
    lineHeight: 12,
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
    fontSize: 10,
    lineHeight: 14,
  },
});
