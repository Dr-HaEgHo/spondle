import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  FlatList,
  ViewStyle,
  TextStyle,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { Colors } from "@/constants/Colors";
import AntDesign from "@expo/vector-icons/AntDesign";
import { Button } from "@/components/ui/Button";
import { ThemedText } from "@/components/ThemedText";

export type Option = {
  label: string;
  value: string;
};

type DropdownProps = {
  label?: string;
  error?: string;
  options: any[] | null;
  value?: string;
  onSelect: (value: string) => void;
  setId?: Function;
  placeholder?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  setAddOpen?: Function;
  ctaTitle?: string;
};

export const DropdownPush: React.FC<DropdownProps> = ({
  label,
  error,
  options,
  value,
  onSelect,
  setId,
  placeholder = "Select an option",
  leftIcon,
  rightIcon,
  containerStyle,
  inputStyle,
  setAddOpen,
  ctaTitle,
}) => {
  const [open, setOpen] = useState(false);

  const handleSelect = (selectedValue: string) => {
    onSelect(selectedValue);
    setOpen(false);
  };

  const getSelectedLabel = () => {
    let selectedLabel;

    if (options !== null) {
      selectedLabel =
        options.find((opt) => opt.value === value)?.label || placeholder;
    }

    return selectedLabel;
  };

  return (
    <View style={[styles.container, containerStyle]}>
      {label && <ThemedText style={styles.label}>{label}</ThemedText>}

      <TouchableOpacity
        style={[styles.inputWrapper, error && styles.inputError]}
        onPress={() => setOpen(!open)}
        activeOpacity={0.8}
      >
        {leftIcon && <View style={styles.icon}>{leftIcon}</View>}

        <ThemedText style={[styles.input, !value && { color: "#999" }, inputStyle]}>
          {getSelectedLabel()}
        </ThemedText>

        {rightIcon ? (
          <View style={styles.icon}>{rightIcon}</View>
        ) : (
          <Feather
            name={open ? "chevron-up" : "chevron-down"}
            size={20}
            color="#666"
            style={styles.icon}
          />
        )}
      </TouchableOpacity>

      <View style={[styles.list, {
        height: open  === true ? "auto" : 0,
        paddingVertical: open  === true ? 10 : 0,
        borderWidth: open  === true ? 1 : 0,
        marginTop: open === true ? 6 : 0 
      }]}>
        {options?.map((item, idx: number) => (
          <TouchableOpacity
            key={idx}
            style={getSelectedLabel() === item.label ? styles.optionHi : styles.option}
            onPress={() => {
              handleSelect(item.value);
              if (setId) setId(item.id);
            }}
          >
            <ThemedText style={styles.optionText}>{item.label}</ThemedText>
          </TouchableOpacity>
        ))}
        {setAddOpen && ctaTitle && (
          <Button
            title={ctaTitle}
            variant="ghost"
            onPress={() => {
              setAddOpen(true);
              setOpen(false);
            }}
            buttonStyle={{
              paddingHorizontal: 0,
              paddingVertical:6,
              gap: 4
            }}
            textStyle={{
              color: Colors["light"].borderGray,
              fontSize: 12,
              fontWeight: 500,
            }}
            iconFront={
              <AntDesign
                name="plus"
                size={16}
                color={Colors["light"].borderGray}
              />
            }
          />
        )}
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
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
    fontSize: 12,
    fontWeight: "600",
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: Colors["light"].borderGray,
  },
  list: {
    borderRadius: 16,
    paddingHorizontal: 8,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: Colors["light"].borderGray,
    marginTop: 6,
    gap: 4,
    overflow: "hidden",
  },
  input: {
    flex: 1,
    fontSize: 12,
    color: "#000",
  },
  icon: {
    marginLeft: 6,
  },
  inputError: {
    borderColor: "crimson",
  },
  errorText: {
    marginTop: 4,
    color: "crimson",
    fontSize: 12,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 12,
    maxHeight: "60%",
    padding: 10,
  },
  option: {
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  optionHi: {
    paddingVertical: 8,
    paddingHorizontal: 4,
    backgroundColor: Colors["light"].purpleLight,
  },
  optionText: {
    fontSize: 12,
    lineHeight: 14,
    fontWeight: 500,
    color: Colors["light"].neutral400,
  },
});
