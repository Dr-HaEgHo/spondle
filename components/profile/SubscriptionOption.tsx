import { Colors } from "@/constants/Colors";
import React from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";
import { ThemedText } from "../ThemedText";

type SubscriptionOptionProps = {
  title: string;
  subtitle: string;
  price: string;
  selected: boolean;
  onSelect: () => void;
};

export const SubscriptionOption: React.FC<SubscriptionOptionProps> = ({
  title,
  subtitle,
  price,
  selected,
  onSelect,
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.container,
        selected ? styles.selectedContainer : styles.unselectedContainer,
      ]}
      onPress={onSelect}
      activeOpacity={0.8}
    >
      <View style={styles.leftSection}>
        <View
          style={[
            styles.radioOuter,
            selected && styles.radioOuterSelected,
          ]}
        >
          <View style={selected && styles.radioInner} />
        </View>
        <View style={styles.textGroup}>
          <ThemedText
            style={[
              styles.title,
              selected ? styles.selectedText : styles.unselectedText,
            ]}
          >
            {title}
          </ThemedText>
          <ThemedText
            style={[
              styles.subtitle,
              selected ? styles.selectedSub : styles.unselectedSub,
            ]}
          >
            {subtitle}
          </ThemedText>
        </View>
      </View>
      <ThemedText
        style={[
          styles.price,
          selected ? styles.selectedText : styles.unselectedText,
        ]}
      >
        {price}
      </ThemedText>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 8,
    marginBottom: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    borderWidth: 1,
  },
  selectedContainer: {
    backgroundColor: "transparent",
    borderColor: Colors['light'].primary,
  },
  unselectedContainer: {
    backgroundColor: "transparent",
    borderColor: "#999",
  },
  leftSection: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  radioOuter: {
    width: 16,
    height: 16,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#999",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  radioOuterSelected: {
    borderColor: Colors['light'].primary,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors['light'].primary,
  },
  textGroup: {
    justifyContent: "center",
  },
  title: {
    fontSize: 14,
    fontWeight: "500",
  },
  subtitle: {
    fontSize: 10,
    marginTop: 0,
  },
  selectedText: {
    color: Colors['light'].primary,
  },
  unselectedText: {
    color: "#666",
  },
  selectedSub: {
    color: Colors['light'].primary,
    fontSize: 10,
  },
  unselectedSub: {
    color: "#666",
    fontSize: 10,
  },
  price: {
    fontWeight: "700",
    fontSize: 14,
  },
})
;