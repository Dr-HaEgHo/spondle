import { router } from "expo-router";
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ImageSourcePropType,
  ViewStyle,
  TextStyle,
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
      <Text style={[styles.title, { color: accentColor }]}>{title}</Text>
      <Text style={[styles.subtitle, { color: accentColor }]}>{subtitle}</Text>
    </TouchableOpacity>
  );
};

export default ToolsCard;

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 16,
    paddingTop: 0,
    alignItems: "center",
    width: "48%",
    height: 118
  },
  iconWrapper: {
    padding: 12,
    borderRadius: 999,
    marginTop: -15,
    marginBottom: 12,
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
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 12,
    textAlign: "center",
  },
});
