import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Ride {
  id: string;
  startTime: number;
  endTime: number;
  distance: number; // meters
  duration: number; // seconds
  avgSpeed: number; // m/s
  mode: 'fast' | 'wander';
  destination: string;
}

interface RidesState {
  rides: Ride[];
  currentRide: Partial<Ride> | null;
  loadRides: () => Promise<void>;
  saveRide: (ride: Ride) => Promise<void>;
  startCurrentRide: (mode: 'fast' | 'wander', destination: string) => void;
  endCurrentRide: (distance: number, avgSpeed: number) => Promise<void>;
}

const STORAGE_KEY = 'wazelike_rides';

export const useRidesStore = create<RidesState>((set, get) => ({
  rides: [],
  currentRide: null,
  
  loadRides: async () => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      if (data) set({ rides: JSON.parse(data) });
    } catch (e) {
      console.error('Failed to load rides:', e);
    }
  },
  
  saveRide: async (ride) => {
    const rides = [ride, ...get().rides];
    set({ rides });
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(rides));
    } catch (e) {
      console.error('Failed to save ride:', e);
    }
  },
  
  startCurrentRide: (mode, destination) => {
    set({ currentRide: { startTime: Date.now(), mode, destination } });
  },
  
  endCurrentRide: async (distance, avgSpeed) => {
    const { currentRide, saveRide } = get();
    if (!currentRide?.startTime) return;
    
    const endTime = Date.now();
    const ride: Ride = {
      id: `ride_${Date.now()}`,
      startTime: currentRide.startTime,
      endTime,
      distance,
      duration: (endTime - currentRide.startTime) / 1000,
      avgSpeed,
      mode: currentRide.mode || 'fast',
      destination: currentRide.destination || 'Unknown',
    };
    
    await saveRide(ride);
    set({ currentRide: null });
  },
}));
