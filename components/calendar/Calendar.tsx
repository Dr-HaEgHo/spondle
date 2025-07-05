import React, { FC } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import dayjs from 'dayjs';

type Props = {
  selectedDate: Date;
};

const Calendar: FC<Props> = ({ selectedDate }) => {
  const daysInMonth = dayjs(selectedDate).daysInMonth();
  const month = dayjs(selectedDate).format('MMMM');
  const year = dayjs(selectedDate).format('YYYY');

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  return (
    <View>
      <Text style={styles.header}>
        {month} {year}
      </Text>
      <View style={styles.grid}>
        {days.map((day) => (
          <View key={day} style={styles.dayBox}>
            <Text>{day}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

export default Calendar;

const styles = StyleSheet.create({
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayBox: {
    width: '14.28%', // 7 days per row
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 0.5,
    borderColor: '#ccc',
  },
});
