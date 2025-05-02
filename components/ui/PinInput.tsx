import React, { useEffect, useRef, useState } from "react";
import {
  View,
  TextInput,
  StyleSheet,
  TextInputProps,
  ViewStyle,
  TextStyle,
} from "react-native";

type PinInputProps = {
  length?: number;
  onComplete?: (pin: string) => void;
  secure?: boolean;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  inputProps?: TextInputProps;
  pin? :any;
  setPin?: any;
};

export const PinInput: React.FC<PinInputProps> = ({
  length = 4,
  onComplete,
  secure = false,
  containerStyle,
  inputStyle,
  inputProps,
  pin,
  setPin
  
}) => {
  const [values, setValues] = useState<string[]>(Array(length).fill(""));
  const inputsRef = useRef<Array<TextInput | null>>([]);

  const handleChange = (text: string, index: number) => {
    const newValues = [...values];
    newValues[index] = text.slice(-1);
    setValues(newValues);

    if (text && index < length - 1) {
      inputsRef.current[index + 1]?.focus();
    }

    if (newValues.every((v) => v !== "") && onComplete) {
      onComplete(newValues.join(""));
    }

    return values
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === "Backspace" && !values[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  useEffect(() => {
    const pin = values.join('')
    setPin(pin)
    // console.log("these are the values: ", pin)
  },[values])

  return (
    <View style={[styles.container, containerStyle]}>
      {Array(length)
        .fill(0)
        .map((_, i) => (
          <TextInput
            key={i}
            ref={(ref) => (inputsRef.current[i] = ref)}
            value={values[i]}
            onChangeText={(text) => handleChange(text, i)}
            onKeyPress={(e) => handleKeyPress(e, i)}
            keyboardType="number-pad"
            maxLength={1}
            secureTextEntry={secure}
            style={[styles.input, inputStyle]}
            {...inputProps}
          />
        ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
  },
  input: {
    width: 64,
    height: 53,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#9CA3AF",
    textAlign: "center",
    fontSize: 22,
    fontWeight: "600",
    color: "#333",
  },
});
