import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Calendar } from 'react-native-calendars';

interface CalendarPickerProps {
  onDateSelect?: (date: string) => void;
  initialDate?: string;
  markedDates?: Record<string, any>;
}

const CalendarPicker: React.FC<CalendarPickerProps> = ({
  onDateSelect,
  initialDate,
  markedDates,
}) => {
  const [selectedDate, setSelectedDate] = useState<string>(initialDate || '');

  const handleDayPress = (day: any) => {
    setSelectedDate(day.dateString);
    if (onDateSelect) onDateSelect(day.dateString);
  };

  return (
    <View style={styles.container}>
      <Calendar
        onDayPress={handleDayPress}
        markedDates={{
          ...markedDates,
          [selectedDate]: {
            selected: true,
            selectedColor: '#FF6F61',
            selectedTextColor: '#fff',
          },
        }}
        theme={{
          todayTextColor: '#FF6F61',
          selectedDayBackgroundColor: '#FF6F61',
          arrowColor: '#FF6F61',
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 10,
    overflow: 'hidden',
  },
});

export default CalendarPicker;
