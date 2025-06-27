import { Colors } from "@/constants/Colors";
import { useState } from "react";
import {
  View,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from "react-native";
import { ThemedText } from "../ThemedText";

type Props = {
  isChecked?: boolean;
  onToggle: () => void;
  label: string;
  containerStyle?: ViewStyle;
  labelStyle?: TextStyle;
};

export const CheckInput: React.FC<Props> = ({
  isChecked,
  onToggle,
  label,
  containerStyle,
  labelStyle,
}) => {

  const [checked, setChecked ] = useState(false);

  const onToggleCheck = () => {
    setChecked(!checked);
    onToggle()
  }
  return (
    <TouchableOpacity
      style={[styles.wrapper, containerStyle]}
      onPress={onToggleCheck}
      activeOpacity={0.8}
    >
      <View style={styles.checkbox}>
        {isChecked || checked ? <View style={styles.innerSquare} /> : <></>}
      </View>
      <ThemedText style={[styles.label, labelStyle]}>{label}</ThemedText>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 16,
    padding: 17,
    paddingHorizontal: 10
  },
  checkbox: {
    width: 22,
    height: 22,
    borderWidth: 1.5,
    borderColor: Colors['light'].borderCheck,
    backgroundColor: Colors['light'].bgCheck,
    borderRadius: 5,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  innerSquare: {
    width: 12,
    height: 12,
    backgroundColor: Colors['light'].primary,
    borderRadius: 2,
  },
  label: {
    fontSize: 14,
    lineHeight: 20,
    color: Colors['light'].borderGray,
  },
});
