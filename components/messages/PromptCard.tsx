import React from "react";
import { View, Image, StyleSheet, TouchableOpacity } from "react-native";
import moment from "moment";
import { usePromptStore } from "@/store/prompts";
import { router } from "expo-router";
import { getPromptById } from "@/constants/promptService";
import { ThemedText } from "../ThemedText";

// Example: format timestamp
const formattedDate = moment("2025-05-14T15:30:00Z").fromNow(); // e.g. "a few seconds ago"

const icon = require("@/assets/images/orangeblock1.png");

type ListItem = {
  id?: any;
  type?: any;
  title?: string;
  subtitle?: string;
  timestamp?: string;
  unreadCount?: number;
  latestMessage?: any;
  room?: any;
  roomId: string;
  promptId: string;
  tag?: string;
  icon?: any; // image source (local or remote)
  name: string;
};

interface Props {
  item: any;
  setLoading: Function;
}

const PromptCard: React.FC<Props> = ({ item, setLoading }) => {
  const { setPromptId, dailyPrompt, setDailyPrompt, setPromptDetails } =
    usePromptStore();

  const handlePress = async (id: string) => {
    console.log("this is the IDEEEE:::", id);
    setLoading(true)
    try {
      const res = await getPromptById(id);
      console.log("FETCH SUCCESS:::::::", res.prompt);
      if (res) {
        setPromptDetails(res.prompt);
        handlePromptId(id);
        router.push("/(chat)/chat");
      }
      setLoading(false);
    } catch (err) {
      console.log("fetch error:::::", err);
      setLoading(false);
    }
  };

  const handlePromptId = (id: string) => {
    if (!id) {
      return;
    }
    setPromptId(id);
  };

  // setPromptDetails(item);
  // handlePromptId(item.room.id);
  // router.push("/(chat)/chat");

  return (
    <TouchableOpacity onPress={() => handlePress(item.prompt.id)}>
      <View style={styles.container}>
        <Image source={icon} style={styles.icon} />
        <View style={styles.content}>
          {/* Tag and Timestamp Row */}
          <View style={styles.headerRow}>
            {/* <View style={styles.tag}>
              {item.tag && (
                <ThemedText style={styles.tagText}>
                  {item?.type.toUpperCase()}
                </ThemedText>
              )}
            </View> */}
            <View></View>
            <ThemedText style={styles.timestamp}>
              {moment(item.lastMessage?.createdAt).fromNow()}
            </ThemedText>
          </View>

          {/* Title */}
          <ThemedText
            style={styles.title}
            numberOfLines={2}
            ellipsizeMode="tail"
          >
            {item.name}
          </ThemedText>

          {/* Subtitle */}
          <ThemedText
            style={styles.subtitle}
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {item.latestMessage?.content ?? "you responded"} 
          </ThemedText>
        </View>

        {/* Unread badge */}
        {item.unreadCount && item.unreadCount > 0 ? (
          <View style={styles.badge}>
            <ThemedText style={styles.badgeText}>{item.unreadCount}</ThemedText>
          </View>
        ) : (
          ""
        )}
      </View>
    </TouchableOpacity>
  );
};

export default PromptCard;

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
    borderRadius: 10,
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
    marginBottom: 8,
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
    lineHeight: 11.8,
    fontWeight: "600",
    color: "#FF5C00",
  },
  timestamp: {
    fontSize: 10,
    color: "#999",
    textAlign: "right",
    //  "end"
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1C1C1E",
    lineHeight: 16,
  },
  subtitle: {
    fontSize: 10,
    color: "#6E6E73",
    marginTop: 2,
  },
  badge: {
    backgroundColor: "#FF3B30",
    width: 24,
    height: 24,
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
