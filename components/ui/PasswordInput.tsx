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
      {label && <Text style={styles.label}>{label}</Text>}

      <View style={[styles.inputWrapper, error && styles.inputError]}>
        <TextInput
          id={id}
          style={styles.input}
          secureTextEntry={hidden}
          placeholderTextColor="#999"
          autoCapitalize="none"
          {...props}
        />

        <TouchableOpacity onPress={() => setHidden(!hidden)} style={styles.icon}>
          <Feather name={hidden ? "eye-off" : "eye"} size={18} color="#666" />
        </TouchableOpacity>
      </View>

      {error ? <Text style={styles.errorText}>{error}</Text> : ""}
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
    fontSize: 16,
    paddingVertical: 10,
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
