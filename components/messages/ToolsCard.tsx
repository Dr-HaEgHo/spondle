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
  item: ListItem;
}

const ToolsCard: React.FC<Props> = ({ item }) => {
  return (
    <View style={styles.container}>
      <Image source={item.icon} style={styles.icon} />
      <ThemedText></ThemedText>

      <View style={styles.content}>
        {/* Tag and Timestamp Row */}
        <View style={styles.headerRow}>
          {item.tag && (
            <View style={styles.tag}>
              <ThemedText style={styles.tagText}>
                {/* {item.tag.toUpperCase()} */}
                TOOLS
              </ThemedText>
            </View>
          )}
          {/* <ThemedText style={styles.timestamp}>{item.timestamp}</ThemedText> */}
        </View>

        {/* Title */}
        <ThemedText style={styles.title} numberOfLines={1} ellipsizeMode="tail">
          {item.title}
        </ThemedText>

        {/* Subtitle */}
        <ThemedText
          style={styles.subtitle}
          numberOfLines={1}
          ellipsizeMode="tail"
        >
          {item.subtitle}
        </ThemedText>
      </View>

      {/* Unread badge */}
      {item.unreadCount !== undefined && (
        <View style={styles.badge}>
          <ThemedText style={styles.badgeText}>{item.unreadCount}</ThemedText>
        </View>
      )}
    </View>
  );
};

export default ToolsCard;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: "center",
    borderBottomWidth: 0.5,
    borderBottomColor: "#eee",
  },
  icon: {
    width: 32,
    height: 32,
    borderRadius: 999,
    marginRight: 19,
  },
  content: {
    flex: 1,
    minWidth: 0,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  tag: {
    backgroundColor: "#FFEFE6",
    paddingHorizontal: 15,
    paddingVertical: 2,
    borderRadius: 20,
    marginRight: 8,
    maxWidth: "70%",
  },
  tagText: {
    fontSize: 9,
    lineHeight: 10.8,
    fontWeight: "600",
    color: "#FF5C00",
  },
  timestamp: {
    fontSize: 12,
    color: "#999",
  },
  title: {
    fontSize: 14,
    lineHeight: 16,
    fontWeight: 600,
    color: "#1C1C1E",
    marginTop: 4,
  },
  subtitle: {
    fontSize: 10,
    lineHeight: 16,
    color: "#6E6E73",
    marginTop: 4,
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
    lineHeight: 14
  },
});
