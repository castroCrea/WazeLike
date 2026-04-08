import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface Props {
  speed: number; // m/s
}

export default function SpeedDisplay({ speed }: Props) {
  const kmh = Math.round(speed * 3.6);
  return (
    <View style={styles.container}>
      <Text style={styles.speed}>{kmh}</Text>
      <Text style={styles.unit}>km/h</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#1A1A2E', borderRadius: 12, padding: 12, alignItems: 'center', minWidth: 80 },
  speed: { color: '#1E90FF', fontSize: 32, fontWeight: '800' },
  unit: { color: '#888', fontSize: 12, fontWeight: '600' },
});
