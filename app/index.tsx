import React, { useEffect } from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import MapDisplay from '../components/MapView';
import SearchBar from '../components/SearchBar';
import ModeToggle from '../components/ModeToggle';
import BottomSheet from '../components/BottomSheet';
import SpeedDisplay from '../components/SpeedDisplay';
import { useMapStore } from '../features/map/useMapStore';
import { useLocation } from '../hooks/useLocation';
import { useNavigation as useAppNavigation } from '../hooks/useNavigation';
import { useRidesStore } from '../features/rides/useRidesStore';

export default function HomeScreen() {
  const router = useRouter();
  const { destination, isNavigating } = useMapStore();
  const { speed } = useLocation();
  const { startNavigation } = useAppNavigation();
  const { loadRides } = useRidesStore();

  useEffect(() => { loadRides(); }, [loadRides]);

  const handleStartNavigation = async () => {
    try {
      await startNavigation();
    } catch {
      Alert.alert('Navigation Error', 'Could not calculate route. Check your connection.');
    }
  };

  return (
    <View style={styles.container}>
      <MapDisplay />
      <SearchBar />
      
      <View style={styles.topControls}>
        <ModeToggle />
      </View>
      
      {isNavigating && (
        <View style={styles.speedContainer}>
          <SpeedDisplay speed={speed} />
        </View>
      )}
      
      {destination && !isNavigating && (
        <View style={styles.startButton}>
          <TouchableOpacity style={styles.navButton} onPress={handleStartNavigation}>
            <Text style={styles.navButtonText}>Start Navigation</Text>
          </TouchableOpacity>
        </View>
      )}
      
      <TouchableOpacity style={styles.historyBtn} onPress={() => router.push('/history')}>
        <Text style={styles.historyText}>📋 History</Text>
      </TouchableOpacity>
      
      <BottomSheet />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0A' },
  topControls: { position: 'absolute', top: 122, left: 16, right: 16, zIndex: 5 },
  speedContainer: { position: 'absolute', top: 180, right: 16, zIndex: 5 },
  startButton: { position: 'absolute', bottom: 120, left: 16, right: 16, zIndex: 5 },
  navButton: { backgroundColor: '#1E90FF', borderRadius: 16, padding: 18, alignItems: 'center' },
  navButtonText: { color: '#fff', fontSize: 18, fontWeight: '700' },
  historyBtn: { position: 'absolute', top: 50, right: 16, zIndex: 15, backgroundColor: '#1A1A2E', borderRadius: 12, padding: 10 },
  historyText: { color: '#fff', fontSize: 14 },
});
