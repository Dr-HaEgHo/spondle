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

const emily = require('@/assets/images/emily.png')

type InputProps = TextInputProps & {
  label?: string;
  error?: string;
  // handleChange: React.ChangeEventHandler<HTMLInputElement> | undefined
};

export const AssingTask: React.FC<InputProps> = ({
  label,
  error,
  // handleChange,
  ...props
}) => {




  const formatTime = (date: Date): string => {
    let hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? "pm" : "am";
  
    hours = hours % 12 || 12; // Convert 0 to 12 for 12 AM
  
    const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes;
  
    return `${hours}:${formattedMinutes}${ampm}`;
  };
  

  return (
    <View style={[n.container]}>
      {label && <Text style={[n.label]}>{label}</Text>}

      <View style={[n.inputWrapper, error && n.inputError]}>
        <View style={n.startDate}>
          <View style={n.imgWrapper}>
            <Image
              source={emily}
              style={n.image}
            />
          </View>
          <Text style={[n.start,{flex:1, fontWeight: 400}]}>You</Text>
          <TouchableOpacity onPress={() => {}} style={n.button}>
            <Text style={n.start}>Add</Text>
          </TouchableOpacity>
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
    fontSize: 16,
    paddingVertical: 10,
  },
  imgWrapper: {
    width: 20,
    height: 20,
    borderRadius: 20,
    overflow:"hidden",
    marginRight: 4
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
