import { Colors } from "@/constants/Colors";
import { useState } from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";
import { ThemedText } from "../ThemedText";

type Category = "All" | "Chat" | "Task" | "Prompt";

const categories: Category[] = [
  "All",
  'Chat',
  // "Task",
  "Prompt",
];

interface Props {
  onSelectCategory?: (category: Category) => void;
}

const CategorySelector: React.FC<Props> = ({ onSelectCategory }) => {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");

  const handlePress = (category: Category) => {
    setSelectedCategory(category);
    onSelectCategory?.(category);
  };

  return (
    <View style={styles.container}>
      {categories.map((category) => (
        <TouchableOpacity
          key={category}
          style={[
            styles.button,
            selectedCategory === category ? styles.selected : styles.unselected,
          ]}
          onPress={() => handlePress(category)}
        >
          <ThemedText
            numberOfLines={1}
            style={[
              styles.text,
              selectedCategory === category
                ? styles.selectedText
                : styles.unselectedText,
            ]}
          >
            {category}
          </ThemedText>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default CategorySelector;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    gap: 11,
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  button: {
    paddingHorizontal: 24,
    paddingVertical: 8,
    borderRadius: 24,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  selected: {
    backgroundColor: Colors["light"].primary,
    borderColor: Colors["light"].primary,
  },
  unselected: {
    backgroundColor: "#FFFFFF",
    borderColor: "#FF4C00",
  },
  text: {
    fontSize: 12,
    lineHeight: 14,
    fontWeight: "500",
  },
  selectedText: {
    color: "#FFFFFF",
  },
  unselectedText: {
    color: "#FF4C00",
  },
});
