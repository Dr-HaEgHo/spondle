import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TextInputProps,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
  TextStyle,
  Image,
} from "react-native";
import { Colors } from "@/constants/Colors";
import { Input } from "@/components/ui/Input";
import { Entypo, Ionicons } from "@expo/vector-icons";

const emily = require("@/assets/images/emily.png");

type InputProps = TextInputProps & {
  label?: string;
  error?: string;
  onAdd: (item: string) => void;
  values: string[];
  metric?: string;
  // setValue?: (value: any) => void;
  // people: any[];
  // handleChange: React.ChangeEventHandler<HTMLInputElement> | undefined
};

export const AddShopItem: React.FC<InputProps> = ({
  label,
  error,
  onAdd,
  values,
  // setValue,
  metric,
  // people,
  // handleChange,
  ...props
}) => {
  const [input, setInput] = useState<string>("");

  return (
    <View style={[n.container]}>
      {label && <Text style={[n.label]}>{label}</Text>}

      <View style={[n.inputWrapper, error && n.inputError]}>
        <View style={n.startDate}>
          {/* <Text>{value}</Text> */}
          <TextInput
            style={{
              // backgroundColor: "orange",
              flex: 1,
              height: 30
            }}
            placeholder="Add Item"
            value={input}
            onChangeText={setInput}
          />
          {input !== "" && (
            <TouchableOpacity
              onPress={() => {
                onAdd(input);
                setInput("");
              }}
              style={n.button}
            >
              <>
                <Ionicons name="add" size={18} color="black" />
                <Text style={n.start}>Add</Text>
              </>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {error && <Text style={n.errorText}>{error}</Text>}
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
    // height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
    gap: 10,
    paddingHorizontal: 6,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: Colors["light"].borderGray,
    // backgroundColor: "#f2f2f2",
  },
  input: {
    flex: 1,
    color: "#000",
    fontSize: 16,
    paddingVertical: 10,
  },
  imgWrapper: {
    width: 20,
    height: 20,
    borderRadius: 20,
    overflow: "hidden",
    marginRight: 4,
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
  },
  button: {
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 6,
    backgroundColor: Colors["light"].neutral200,
    flexDirection: "row",
    gap: 4,
  },
  imgContainer: {
    flexDirection: "row",
    gap: 8,
  },
  startDate: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    // flex: 1,
  },
  start: {
    fontSize: 12,
    fontWeight: 600,
    lineHeight: 20,
    color: Colors["light"].neutral600,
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
