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
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { Colors } from "@/constants/Colors";
import DateTimePicker from "@react-native-community/datetimepicker";
import DateTimePickerModal from "react-native-modal-datetime-picker";

type InputProps = TextInputProps & {
  label?: string;
  error?: string;
  startTime: Date;
  setStartTime: Function;  
  endTime: Date;
  setEndTime: Function;  
  // handleChange: React.ChangeEventHandler<HTMLInputElement> | undefined
};

export const MultipleTimeInput: React.FC<InputProps> = ({
  label,
  error,
  startTime, 
  setStartTime,
  endTime, 
  setEndTime,
  // handleChange,
  ...props
}) => {


  const [isTimePickerVisible, setTimePickerVisibility] = useState(false);
  const [isEndTimePickerVisible, setEndTimePickerVisibility] = useState(false);

  const showTimePicker = () => setTimePickerVisibility(true);
  const hideTimePicker = () => setTimePickerVisibility(false);
 
  const showEndTimePicker = () => setEndTimePickerVisibility(true);
  const hideEndTimePicker = () => setEndTimePickerVisibility(false);

  const handleConfirm = (time: Date) => {
    setStartTime(time)
    hideTimePicker();
  };

  const handleConfirmEnd = (time: Date) => {
    setEndTime(time)
    hideEndTimePicker();
  };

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
          <Text style={n.start}>Start</Text>
          <TouchableOpacity onPress={() => showTimePicker()} style={n.button}>
            <Text style={n.start}>{formatTime(startTime)}</Text>
          </TouchableOpacity>
        </View>
        
        <View style={n.startDate}>
          <Text style={n.start}>Start</Text>
          <TouchableOpacity onPress={() => showEndTimePicker()} style={n.button}>
            <Text style={n.start}>{formatTime(endTime)}</Text>
          </TouchableOpacity>
        </View>
       
      </View>
      <DateTimePickerModal
        isVisible={isTimePickerVisible}
        mode="time"
        date={startTime || new Date()}
        onConfirm={handleConfirm}
        onCancel={hideTimePicker}
        is24Hour={false} // Set to true for 24hr format
      />
      
      <DateTimePickerModal
        isVisible={isEndTimePickerVisible}
        mode="time"
        date={endTime || new Date()}
        onConfirm={handleConfirmEnd}
        onCancel={hideEndTimePicker}
        is24Hour={false} // Set to true for 24hr format
      />

  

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
    paddingVertical: 10,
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
  button: {
    paddingVertical: 5,
    paddingHorizontal: 8,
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
