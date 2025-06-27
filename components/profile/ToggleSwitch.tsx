import { Colors } from '@/constants/Colors';
import { useState, useEffect } from 'react';
import { View, Text, Switch, StyleSheet, TextStyle, ViewStyle } from 'react-native';
import { ThemedText } from '../ThemedText';

interface ToggleSwitchProps {
  label?: string;
  value?: boolean;
  onChange?: (value: boolean) => void;
  trackColorOn?: string;
  trackColorOff?: string;
  textStyle?: TextStyle;
  containerStyle?: ViewStyle;
}

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  label = 'Toggle Label',
  value = false,
  onChange,
  trackColorOn = '#FF5400',
  trackColorOff = '#D1D5DB',
  textStyle,
  containerStyle,
}) => {
  const [isEnabled, setIsEnabled] = useState<boolean>(value);

  useEffect(() => {
    setIsEnabled(value);
  }, [value]);

  const toggleSwitch = () => {
    const newValue = !isEnabled;
    setIsEnabled(newValue);
    if (onChange) onChange(newValue);
  };

  return (
    <View style={[styles.container, containerStyle]}>
      <ThemedText style={[styles.label, textStyle]}>{label}</ThemedText>
      <Switch
        trackColor={{ false: trackColorOff, true: trackColorOn }}
        thumbColor="#fff"
        style={{
          transform: [{ scaleX: 1 }, { scaleY: 1 }] 
        }}
        ios_backgroundColor={trackColorOff}
        onValueChange={toggleSwitch}
        value={isEnabled}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    paddingVertical: 8,
    backgroundColor: Colors["light"].profileBg,
    borderColor: Colors["light"].profileBorder,
    borderBottomWidth: 1,
  },
  label: {
    flex: 1,
    fontSize: 12,
    fontWeight: 400,
    color: Colors["light"].profileTitle,
  },
});

export default ToggleSwitch;
