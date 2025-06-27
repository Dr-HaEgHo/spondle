import { useState } from "react";
import {
  View,
  TextInput,
  TextInputProps,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
  TextStyle,
  Image,
} from "react-native";
import { Colors } from "@/constants/Colors";
import { ThemedText } from "@/components/ThemedText";

const emily = require("@/assets/images/emily.png");

type InputProps = TextInputProps & {
  label?: string;
  error?: string;
  onAdd: () => void;
  people: any[];
  // handleChange: React.ChangeEventHandler<HTMLInputElement> | undefined
};

export const AssignTask: React.FC<InputProps> = ({
  label,
  error,
  onAdd,
  people,
  // handleChange,
  ...props
}) => {
  return (
    <View style={[n.container]}>
      {label && <ThemedText style={[n.label]}>{label}</ThemedText>}

      <View style={[n.inputWrapper, error && n.inputError]}>
        <View style={n.startDate}>
          <View style={n.imgContainer}>
            { people.length ? people.map((item, idx: number) => (
              <View key={idx} style={n.imgWrapper}>
                <Image source={{uri: item.photoUrl}} style={n.image} />
              </View>
            )) : ""}
          </View>
          <TouchableOpacity onPress={() => onAdd()} style={n.button}>
            <ThemedText style={n.start}>Add</ThemedText>
          </TouchableOpacity>
        </View>
      </View>

      {error && <ThemedText style={n.errorText}>{error}</ThemedText>}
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
    fontSize: 12,
    fontWeight: "600",
  },
  inputWrapper: {
    borderRadius: 16,
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: Colors["light"].borderGray,
    // backgroundColor: "#f2f2f2",
  },
  input: {
    flex: 1,
    color: "#000",
    fontSize: 12,
    paddingVertical: 10,
  },
  imgWrapper: {
    width: 20,
    height: 20,
    borderRadius: 20,
    borderWidth: 0.5,
    borderColor: Colors["light"].purpleLight,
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
    paddingHorizontal: 20,
    borderRadius: 6,
    backgroundColor: Colors["light"].neutral200,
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
