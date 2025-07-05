import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { FC } from "react";
import { Colors } from "@/constants/Colors";
import { formatTime } from "@/constants/functions";

interface EventProps {
  description: string;
  start: string;
  end: string;
  bgColor: string;
  onPress: () => void;
}

const Event: FC<EventProps> = ({ description, start, end, bgColor, onPress }) => {

  // STATE GOES HERE

  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <View style={[styles.bar, {backgroundColor: bgColor}]} />
      <View style={styles.contentWrapper}>
        <Text style={styles.title}>{description}</Text>
        <Text style={styles.subtitle}>{formatTime(new Date(start))} - {formatTime(new Date(end))} </Text>
      </View>
      {/* <Text>Event</Text> */}
    </TouchableOpacity>
  );
};

export default Event;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderBottomWidth: 0.75,
    borderColor: Colors["light"].neutral300,
    paddingVertical: 6
  },
  bar: {
    // backgroundColor: Colors["light"].primary,
    // backgroundColor: bgColor,
    width: 4,
    height: 40,
    borderRadius: 10, 
  },
  contentWrapper: {
    gap: 4,
  },
  title: {
    fontSize: 14,
    fontWeight: 700,
    color: "#000",
  },
  subtitle: {
    color: Colors["light"].neutral500,
    fontSize: 12
  },
});
