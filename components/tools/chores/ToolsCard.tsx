import { ThemedText } from "@/components/ThemedText";
import { router } from "expo-router";
import React from "react";
import {
  View,
  StyleSheet,
  Image,
  ImageSourcePropType,
  TouchableOpacity,
} from "react-native";

type ToolsCardProps = {
  title: string;
  subtitle: string;
  icon: ImageSourcePropType;
  backgroundColor: string;
  accentColor: string;
  route: string;
};

const ToolsCard: React.FC<ToolsCardProps> = ({
  title,
  subtitle,
  icon,
  backgroundColor,
  accentColor,
  route,
}) => {
  return (
    <TouchableOpacity onPress={() => {
      router.push(route)
    }} style={[styles.card, { backgroundColor }]}>
      <View style={[styles.iconWrapper, { backgroundColor: accentColor }]}>
        <Image source={icon} style={styles.icon} resizeMode="contain" />
      </View>
      <ThemedText style={[styles.title, { color: accentColor }]}>{title}</ThemedText>
      <ThemedText style={[styles.subtitle, { color: accentColor }]}>{subtitle}</ThemedText>
    </TouchableOpacity>
  );
};

export default ToolsCard;

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 6,
    paddingTop: 0,
    alignItems: "center",
    width: "48%",
    height: 118
  },
  iconWrapper: {
    padding: 12,
    borderRadius: 999,
    marginTop: -15,
    marginBottom: 20,
    width: 55,
    height: 55,
    alignItems: "center",
    justifyContent: "center"
  },
  icon: {
    width: 40,
    height: 40,
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    lineHeight: 16,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 10,
    textAlign: "center",
    lineHeight: 12,
  },
});
