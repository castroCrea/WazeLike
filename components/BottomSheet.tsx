import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useMapStore } from '../features/map/useMapStore';
import { useRideTracking } from '../hooks/useRideTracking';

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
}

function formatDistance(meters: number): string {
  return meters >= 1000 ? `${(meters / 1000).toFixed(1)} km` : `${Math.round(meters)} m`;
}

export default function BottomSheet() {
  const { route, destination, isNavigating, clearNavigation } = useMapStore();
  const { distance, elapsed, avgSpeed, stopTracking } = useRideTracking();

  if (!route && !isNavigating) return null;

  const handleStop = async () => {
    await stopTracking();
    clearNavigation();
  };

  return (
    <View style={styles.container}>
      {destination && (
        <Text style={styles.destination} numberOfLines={1}>{destination.name.split(',')[0]}</Text>
      )}
      <View style={styles.stats}>
        {isNavigating ? (
          <>
            <Stat label="Distance" value={formatDistance(distance)} />
            <Stat label="Time" value={formatDuration(elapsed)} />
            <Stat label="Avg Speed" value={`${(avgSpeed * 3.6).toFixed(0)} km/h`} />
          </>
        ) : route ? (
          <>
            <Stat label="Distance" value={formatDistance(route.distance)} />
            <Stat label="Est. Time" value={formatDuration(Math.round(route.duration))} />
          </>
        ) : null}
      </View>
      {isNavigating && (
        <TouchableOpacity style={styles.stopBtn} onPress={handleStop}>
          <Text style={styles.stopText}>Stop Navigation</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#1A1A2E', borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20, paddingBottom: 36 },
  destination: { color: '#fff', fontSize: 18, fontWeight: '700', marginBottom: 12 },
  stats: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 16 },
  stat: { alignItems: 'center' },
  statValue: { color: '#1E90FF', fontSize: 20, fontWeight: '700' },
  statLabel: { color: '#888', fontSize: 12, marginTop: 4 },
  stopBtn: { backgroundColor: '#FF4444', borderRadius: 12, padding: 16, alignItems: 'center' },
  stopText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
