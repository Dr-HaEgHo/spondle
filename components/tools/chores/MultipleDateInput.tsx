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
import DateTimePicker from "@react-native-community/datetimepicker";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import { ThemedText } from "@/components/ThemedText";

type InputProps = TextInputProps & {
  label?:string;
  startlabel?: string;
  endlabel?: string;
  error?: string;
  startDate: Date;
  setStartDate: Function;  
  endDate: Date;
  setEndDate: Function;  
  // handleChange: React.ChangeEventHandler<HTMLInputElement> | undefined
};

export const MultipleDateInput: React.FC<InputProps> = ({
  label,
  startlabel = "Start",
  endlabel = "End",
  error,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  // handleChange,
  ...props
}) => {


  const [date, setDate] = useState(new Date());
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [isEndDatePickerVisible, setEndDatePickerVisibility] = useState(false);

  const showDatePicker = () => setDatePickerVisibility(true);
  const hideDatePicker = () => setDatePickerVisibility(false);
  
  const showEndDatePicker = () => setEndDatePickerVisibility(true);
  const hideEndDatePicker = () => setEndDatePickerVisibility(false);

  const handleConfirmStartDate = (date: Date) => {
    setStartDate(date)
    hideDatePicker();
  };

  const handleConfirmEndDate = (date: Date) => {
    setEndDate(date)
    hideEndDatePicker();
  };

  const onChange = (event: any, selectedDate: any) => {
    // const currentDate = selectedDate || date;
    // setShowPicker(Platform.OS === "ios"); // iOS keeps it open
    // setDate(currentDate);
  };

  const formatDate = (date: Date): string => {
    const day = date.getDate();
    const month = date.toLocaleString("default", { month: "long" }); // e.g., "April"
    const year = date.getFullYear();
  
    // Get ordinal suffix
    const getOrdinal = (n: number): string => {
      if (n > 3 && n < 21) return "th";
      switch (n % 10) {
        case 1: return "st";
        case 2: return "nd";
        case 3: return "rd";
        default: return "th";
      }
    };
  
    return `${day}${getOrdinal(day)} ${month}, ${year}`;
  };
  

  return (
    <View style={[n.container]}>
      {label && <ThemedText style={[n.label]}>{label}</ThemedText>}

      <View style={[n.inputWrapper, error && n.inputError]}>
        <View style={n.startDate}>
          <ThemedText style={n.start}>{startlabel}</ThemedText>
          <TouchableOpacity onPress={() => showDatePicker()} style={n.button}>
            <ThemedText style={n.start}>{formatDate(startDate) ?? formatDate(date)}</ThemedText>
          </TouchableOpacity>
        </View>
        <View style={n.startDate}>
          <ThemedText style={n.start}>{endlabel}</ThemedText>
          <TouchableOpacity onPress={() => showEndDatePicker()} style={n.button}>
            <ThemedText style={n.start}>{formatDate(endDate) ?? formatDate(date)}</ThemedText>
          </TouchableOpacity>
        </View>
      </View>
      <DateTimePickerModal
        isVisible={isDatePickerVisible}
        mode="date"
        date={date || new Date()}
        onConfirm={handleConfirmStartDate}
        onCancel={hideDatePicker}
        // optional customizations:
        // locale="en_GB"
        // minimumDate={new Date(date)}
        // maximumDate={new Date(date)}
        // isDarkModeEnabled={true}
      />

      <DateTimePickerModal
        isVisible={isEndDatePickerVisible}
        mode="date"
        date={date || new Date()}
        onConfirm={handleConfirmEndDate}
        onCancel={hideEndDatePicker}
        // optional customizations:
        // locale="en_GB"
        // minimumDate={new Date()}
        // maximumDate={new Date(date)}
        // isDarkModeEnabled={true}
      />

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
    paddingVertical: 10,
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
