import { router } from "expo-router";
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ImageSourcePropType,
  TouchableOpacity,
} from "react-native";

type QuickActionCardProps = {
  title: string;
  icon: ImageSourcePropType;
  backgroundColor: string;
  iconBackground: string;
  color: string;
  route: string;
};

const ChoresCard: React.FC<QuickActionCardProps> = ({
  title,
  icon,
  backgroundColor,
  iconBackground,
  color,
  route
}) => {
  return (
    <TouchableOpacity onPress={() => {
      // alert("clicked")
      router.push('tools/chores/chores-schedule');
    }} style={[styles.card, { backgroundColor }]}>
      <View style={[styles.iconWrapper, { backgroundColor: iconBackground }]}>
        <Image source={icon} style={[styles.icon, { tintColor: color }]} />
      </View>
      <Text style={[styles.title, { color }]}>{title}</Text>
    </TouchableOpacity>
  );
};

export default ChoresCard;

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 8,
    paddingBottom: 16,
    alignItems: "flex-start",
    width: "47%",
    gap: 12,
  },
  iconWrapper: {
    padding: 5,
    borderRadius: 12,
  },
  icon: {
    width: 20,
    height: 20,
  },
  title: {
    fontSize: 12,
    fontWeight: "500",
  },
});
