import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  LayoutAnimation,
  Platform,
  UIManager,
  StyleSheet
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';

interface ExpenseItem {
  label: string;
  value: string;
}

interface HomeExpensesSectionProps {
  title?: string;
  initialItems?: ExpenseItem[];
}

if (Platform.OS === 'android') {
  UIManager.setLayoutAnimationEnabledExperimental?.(true);
}

const HomeExpensesSection: React.FC<HomeExpensesSectionProps> = ({
  title = 'Home expenses',
  initialItems = [
    { label: 'Rent', value: '0.00' },
    { label: 'Mortgage', value: '0.00' },
    { label: 'Council tax', value: '0.00' },
    { label: 'Energy bill', value: '0.00' }
  ]
}) => {
  const [expanded, setExpanded] = useState(true);
  const [items, setItems] = useState<ExpenseItem[]>(initialItems);

  const toggleExpand = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded(!expanded);
  };

  const updateValue = (index: number, text: string) => {
    const updated = [...items];
    updated[index].value = text;
    setItems(updated);
  };

  const addNewItem = () => {
    setItems([...items, { label: 'New item', value: '0.00' }]);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={toggleExpand} style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <Feather
          name={expanded ? 'chevron-up' : 'chevron-down'}
          size={20}
          color="#4B5563"
        />
      </TouchableOpacity>

      {expanded && 
        items.map((item, index) => (
          <View key={index} style={styles.row}>
            <Text style={styles.label}>{item.label}</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={`$${item.value}`}
              onChangeText={(text) => updateValue(index, text.replace(/[^0-9.]/g, ''))}
            />
          </View>
        ))}

      {expanded && (
        <TouchableOpacity style={styles.addRow} onPress={addNewItem}>
          <Feather name="plus" size={16} color="#6B7280" />
          <Text style={styles.addText}>Add new item</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default HomeExpensesSection;

const styles = StyleSheet.create({
  container: {
    overflow: "hidden",
    marginVertical: 10
  },
  header: {
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    backgroundColor: Colors["light"].neutral100,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 10,
    marginBottom: 8
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151'
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderColor: Colors["light"].neutral100,
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    color: '#374151'
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderColor: '#D1D5DB',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    minWidth: 80,
    textAlign: 'right'
  },
  addRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 12
  },
  addText: {
    color: '#6B7280',
    fontSize: 14,
    marginLeft: 6
  }
});
