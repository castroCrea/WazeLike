import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ride } from '../features/rides/useRidesStore';

function formatDate(ts: number) {
  return new Date(ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

export default function RideCard({ ride }: { ride: Ride }) {
  const km = (ride.distance / 1000).toFixed(1);
  const min = Math.floor(ride.duration / 60);
  const kmh = (ride.avgSpeed * 3.6).toFixed(0);

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.dest} numberOfLines={1}>{ride.destination.split(',')[0]}</Text>
        <View style={[styles.badge, ride.mode === 'wander' && styles.wanderBadge]}>
          <Text style={styles.badgeText}>{ride.mode === 'fast' ? '⚡ Fast' : '🌿 Wander'}</Text>
        </View>
      </View>
      <Text style={styles.date}>{formatDate(ride.startTime)}</Text>
      <View style={styles.stats}>
        <Stat value={`${km} km`} label="Distance" />
        <Stat value={`${min} min`} label="Duration" />
        <Stat value={`${kmh} km/h`} label="Avg Speed" />
      </View>
    </View>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#1A1A2E', borderRadius: 16, padding: 16, marginBottom: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  dest: { color: '#fff', fontSize: 16, fontWeight: '700', flex: 1, marginRight: 8 },
  badge: { backgroundColor: '#1E90FF', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 },
  wanderBadge: { backgroundColor: '#2ECC71' },
  badgeText: { color: '#fff', fontSize: 12, fontWeight: '600' },
  date: { color: '#888', fontSize: 12, marginBottom: 12 },
  stats: { flexDirection: 'row', justifyContent: 'space-between' },
  stat: {},
  statValue: { color: '#1E90FF', fontSize: 16, fontWeight: '700' },
  statLabel: { color: '#888', fontSize: 11 },
});
