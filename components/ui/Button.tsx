import { Colors } from "@/constants/Colors";
import React from "react";
import {
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  ViewStyle,
  TextStyle,
  GestureResponderEvent,
} from "react-native";

type ButtonProps = {
  title: string;
  onPress?: (event: GestureResponderEvent) => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: "primary" | "outline" | "ghost";
  fullWidth?: boolean;
  buttonStyle?: ViewStyle;
  textStyle?: TextStyle;
  icon?: React.ReactNode;
  iconFront?: React.ReactNode;
};

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  loading = false,
  disabled = false,
  variant = "primary",
  fullWidth = false,
  buttonStyle,
  textStyle,
  icon,
  iconFront,
}) => {
  const getButtonStyle = (): ViewStyle => {
    switch (variant) {
      case "outline":
        return {
          backgroundColor: "transparent",
          borderWidth: 1,
          borderColor: Colors['light'].primary,
        };
      case "ghost":
        return {
          backgroundColor: "transparent",
        };
      case "primary":
      default:
        return {
          backgroundColor: Colors['light'].primary,
        };
    }
  };

  const getTextStyle = (): TextStyle => {
    switch (variant) {
      case "outline":
        return { color: Colors['light'].primary, };
      case "ghost":
        return { color: Colors['light'].primary, };
      case "primary":
      default:
        return { color: "#fff" };
    }
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
      style={[
        styles.button,
        getButtonStyle(),
        fullWidth && { width: "100%" },
        (disabled || loading) && styles.disabled,
        buttonStyle,
        { 
          opacity: disabled ? 0.3 : 1
        }
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={variant === "primary" ? "#fff" : "#007AFF"} />
      ) : (
        <>
          {iconFront && <>{iconFront}</>}
          <Text style={[styles.text, getTextStyle(), textStyle]}>
            {title}
          </Text>
          {icon && <>{icon}</>}
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    paddingHorizontal: 34,
    borderRadius: 20,
    alignSelf: "flex-start",
    gap: 10,
  },
  text: {
    fontWeight: "600",
    fontSize: 14,
  },
  disabled: {
    opacity: 0.5,
  },
});