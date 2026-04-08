import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useMapStore, NavigationMode } from '../features/map/useMapStore';

export default function ModeToggle() {
  const { mode, setMode } = useMapStore();

  return (
    <View style={styles.container}>
      {(['fast', 'wander'] as NavigationMode[]).map((m) => (
        <TouchableOpacity
          key={m}
          style={[styles.button, mode === m && styles.active]}
          onPress={() => setMode(m)}
        >
          <Text style={[styles.text, mode === m && styles.activeText]}>
            {m === 'fast' ? '⚡ Fast' : '🌿 Wander'}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', backgroundColor: '#1A1A2E', borderRadius: 24, padding: 4 },
  button: { flex: 1, paddingVertical: 10, paddingHorizontal: 16, borderRadius: 20, alignItems: 'center' },
  active: { backgroundColor: '#1E90FF' },
  text: { color: '#888', fontSize: 14, fontWeight: '600' },
  activeText: { color: '#fff' },
});
