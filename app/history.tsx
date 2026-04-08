import React, { useEffect } from 'react';
import { View, FlatList, Text, StyleSheet } from 'react-native';
import { useRidesStore } from '../features/rides/useRidesStore';
import RideCard from '../components/RideCard';

export default function HistoryScreen() {
  const { rides, loadRides } = useRidesStore();

  useEffect(() => { loadRides(); }, [loadRides]);

  return (
    <View style={styles.container}>
      {rides.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>🗺️</Text>
          <Text style={styles.emptyText}>No rides yet</Text>
          <Text style={styles.emptySubtext}>Complete a navigation to see your history</Text>
        </View>
      ) : (
        <FlatList
          data={rides}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <RideCard ride={item} />}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0A' },
  list: { padding: 16 },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 32 },
  emptyIcon: { fontSize: 64, marginBottom: 16 },
  emptyText: { color: '#fff', fontSize: 24, fontWeight: '700', marginBottom: 8 },
  emptySubtext: { color: '#888', fontSize: 16, textAlign: 'center' },
});
