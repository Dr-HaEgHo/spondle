import { countryList } from '@/constants/data';
import { useState } from 'react';
import { View, TextInput, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { ThemedText } from '../ThemedText';

type Country = typeof countryList[number];

export default function CountryAutoComplete() {
  const [input, setInput] = useState('');
  const [suggestions, setSuggestions] = useState<Country[]>([]);
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);

  const handleChange = (text: string) => {
    setInput(text);

    if (text.length === 0) {
      setSuggestions([]);
    } else {
      const filtered = countryList.filter((country) =>
        country.toLowerCase().startsWith(text.toLowerCase())
      );
      setSuggestions(filtered.slice(0, 10)); // limit suggestions
    }
  };

  const handleSelect = (country: Country) => {
    setInput(country);
    setSelectedCountry(country);
    setSuggestions([]);
  };

  return (
    <View style={styles.container}>
      <TextInput
        value={input}
        onChangeText={handleChange}
        placeholder="Enter a country..."
        style={styles.input}
      />

      {suggestions.length > 0 && (
        <FlatList showsVerticalScrollIndicator={false}
          data={suggestions}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => handleSelect(item)} style={styles.suggestionItem}>
              <ThemedText>{item}</ThemedText>
            </TouchableOpacity>
          )}
          style={styles.suggestionsContainer}
          keyboardShouldPersistTaps="handled"
        />
      )}

      {selectedCountry && (
        <ThemedText style={styles.selectedText}>
          You selected: {selectedCountry}
        </ThemedText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 80,
    paddingHorizontal: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    fontSize: 16,
  },
  suggestionsContainer: {
    marginTop: 5,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    maxHeight: 200,
    backgroundColor: '#fff',
  },
  suggestionItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  selectedText: {
    marginTop: 20,
    fontSize: 16,
    fontWeight: 'bold',
    color: 'green',
  },
});
