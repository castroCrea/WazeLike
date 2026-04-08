import React, { useState, useCallback } from 'react';
import { View, TextInput, FlatList, TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { searchLocation, GeocodingResult } from '../services/api/geocoding';
import { useMapStore } from '../features/map/useMapStore';

const MIN_SEARCH_LENGTH = 3;

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<GeocodingResult[]>([]);
  const [loading, setLoading] = useState(false);
  const setDestination = useMapStore((state) => state.setDestination);

  const search = useCallback(async (text: string) => {
    setQuery(text);
    if (text.length < MIN_SEARCH_LENGTH) { setResults([]); return; }
    setLoading(true);
    try {
      const res = await searchLocation(text);
      setResults(res);
    } catch (_e) {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const selectResult = (item: GeocodingResult) => {
    setDestination({
      coordinate: { latitude: item.lat, longitude: item.lon },
      name: item.displayName,
    });
    setQuery(item.displayName.split(',')[0]);
    setResults([]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Search destination..."
          placeholderTextColor="#888"
          value={query}
          onChangeText={search}
        />
        {loading && <ActivityIndicator color="#1E90FF" style={styles.loader} />}
      </View>
      {results.length > 0 && (
        <FlatList
          style={styles.results}
          data={results}
          keyExtractor={(_, i) => String(i)}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.resultItem} onPress={() => selectResult(item)}>
              <Text style={styles.resultText} numberOfLines={2}>{item.displayName}</Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { position: 'absolute', top: 50, left: 16, right: 16, zIndex: 10 },
  inputRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1A1A2E', borderRadius: 12, paddingHorizontal: 16, height: 56 },
  input: { flex: 1, color: '#fff', fontSize: 16 },
  loader: { marginLeft: 8 },
  results: { backgroundColor: '#1A1A2E', borderRadius: 12, marginTop: 4, maxHeight: 240 },
  resultItem: { padding: 14, borderBottomWidth: 1, borderBottomColor: '#2A2A4E' },
  resultText: { color: '#fff', fontSize: 14 },
});
