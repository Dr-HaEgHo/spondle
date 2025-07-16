import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { FC } from "react";
import { ThemedText } from "@/components/ThemedText";
import { Colors } from "@/constants/Colors";

interface Props {
  meal: string;
  recipe: string;
  link?: string;
}

const MealDayCard: FC<Props> = ({ meal, recipe, link }) => {
  return (
    <View
      style={{
        backgroundColor: Colors["light"].neutral50,
        borderColor: Colors["light"].neutral100,
        borderWidth: 1,
        padding: 6,
        borderRadius: 6,
      }}
    >
      <ThemedText
        style={{
          fontSize: 16,
          lineHeight: 20,
          fontWeight: 700,
          color: "#000",
          marginBottom: 6,
          textTransform: "capitalize",
        }}
      >
        {meal.toLowerCase()}
      </ThemedText>
      <View>
        <ThemedText
          style={{
            fontSize: 12,
            lineHeight: 20,
            fontWeight: 500,
            color: "#000",
          }}
        >
          {recipe}
        </ThemedText>
        {link && (
          <TouchableOpacity>
            <ThemedText
              style={{
                fontSize: 12,
                lineHeight: 14,
                fontWeight: 400,
                color: Colors["light"].chorePurple,
                fontStyle: "italic",
              }}
            >
              {link}
            </ThemedText>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default MealDayCard;

const styles = StyleSheet.create({});
