import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TextInputProps,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { Colors } from "@/constants/Colors";
import { ThemedText } from "../ThemedText";

type PasswordInputProps = TextInputProps & {
  label?: string;
  error?: string;
  id: string;
  touched: boolean;
};

export const PasswordInput: React.FC<PasswordInputProps> = ({
  label,
  error,
  id,
  touched,
  ...props
}) => {
  const [hidden, setHidden] = useState(true);

  return (
    <View style={styles.container}>
      {label && <ThemedText style={styles.label}>{label}</ThemedText>}

      <View style={[styles.inputWrapper, error && styles.inputError]}>
        <TextInput
          id={id}
          style={styles.input}
          secureTextEntry={hidden}
          placeholderTextColor="#999"
          allowFontScaling={false}
          autoCapitalize="none"
          {...props}
        />

        <TouchableOpacity onPress={() => setHidden(!hidden)} style={styles.icon}>
          <Feather name={hidden ? "eye-off" : "eye"} size={20} color="#666" />
        </TouchableOpacity>
      </View>

      {error ? <ThemedText style={styles.errorText}>{error}</ThemedText> : ""}
    </View>
  );
};

const styles = StyleSheet.create({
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
    borderRadius: 16,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: Colors["light"].borderGray,
  },
  input: {
    flex: 1,
    color: "#000",
    fontSize: 14,
    lineHeight: 14,
    paddingVertical: 15,
  },
  icon: {
    marginLeft: 8,
    height: 30,
    width: 30,
    alignItems: "center",
    justifyContent: "center"
  },
  inputError: {
    borderColor: "crimson",
  },
  errorText: {
    marginTop: 4,
    color: "crimson",
    fontSize: 12,
  },
});
