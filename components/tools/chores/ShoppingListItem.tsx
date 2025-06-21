import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { FC } from "react";
import { Colors } from "@/constants/Colors";
import { AntDesign } from "@expo/vector-icons";

interface props {
  name: string;
  deleteAction: (input: string) => void;
}

const ShoppingListItem: FC<props> = ({ name, deleteAction }) => {
  return (
    <View
      style={{
        flex: 1,
        padding: 10,
        backgroundColor: Colors["light"].purpleLight,
        borderRadius: 50,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <Text>{name}</Text>
      <TouchableOpacity onPress={() => deleteAction(name)}>
        <AntDesign name="close" size={18} color="black" />
      </TouchableOpacity>
    </View>
  );
};

export default ShoppingListItem;

const styles = StyleSheet.create({});
