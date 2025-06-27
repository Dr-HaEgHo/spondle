import { useState } from "react";
import {
  View,
  TextInput,
  TextInputProps,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
  TextStyle,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { Colors } from "@/constants/Colors";
import { ThemedText } from "../ThemedText";

type InputProps = TextInputProps & {
  label?: string;
  error?: string;
  secureText?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  inputWrapperStyle?: ViewStyle;
  labelStyle?: TextStyle;
  touched?: boolean;
  id?: string;
  disabled?: boolean;
  // handleChange: React.ChangeEventHandler<HTMLInputElement> | undefined
};

export const Input: React.FC<InputProps> = ({
  label,
  error,
  secureText = false,
  leftIcon,
  rightIcon,
  containerStyle,
  inputStyle,
  inputWrapperStyle,
  labelStyle,
  touched,
  id,
  disabled,
  // handleChange,
  ...props
}) => {
  const [hide, setHide] = useState(secureText);

  return (
    <View style={[n.container, containerStyle]}>
      {label && <ThemedText style={[n.label, labelStyle]}>{label}</ThemedText>}

      <View style={[n.inputWrapper, error && n.inputError, inputWrapperStyle]}>
        {leftIcon && <View style={n.icon}>{leftIcon}</View>}

        <TextInput
          id={id}
          style={[n.input, inputStyle]}
          secureTextEntry={hide}
          placeholderTextColor="#999"
          // onChangeText={handleChange}
          allowFontScaling={false}
          {...props}
        />

        {secureText ? (
          <TouchableOpacity onPress={() => setHide(!hide)} style={n.icon}>
            <Feather name={hide ? "eye-off" : "eye"} size={18} color="#666" />
          </TouchableOpacity>
        ) : (
          rightIcon && <View style={n.icon}>{rightIcon}</View>
        )}
      </View>

      { error && <ThemedText style={n.errorText}>{error}</ThemedText>}
    </View>
  );
};

const n = StyleSheet.create({
  container: {
    marginVertical: 8,
    width: "100%",
  },
  label: {
    marginBottom: 6,
    color: "#333",
    fontSize: 14,
    fontWeight: "600",
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    // backgroundColor: "#f2f2f2",
    borderRadius: 16,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: Colors['light'].borderGray
  },
  input: {
    flex: 1,
    color: "#000",
    fontSize: 14,
    lineHeight: 16,
    paddingVertical: 15,
  },
  icon: {
    marginLeft: 6,
  },
  inputError: {
    borderWidth: 1,
    borderColor: "crimson",
  },
  errorText: {
    marginTop: 4,
    color: "crimson",
    fontSize: 12,
  },
});
