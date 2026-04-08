import { useState, useEffect, useRef } from 'react';
import { useMapStore } from '../features/map/useMapStore';
import { useRidesStore } from '../features/rides/useRidesStore';

function haversineDistance(
  lat1: number, lon1: number,
  lat2: number, lon2: number
): number {
  const R = 6371000; // Earth radius in meters
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
    Math.cos((lat2 * Math.PI) / 180) *
    Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function useRideTracking() {
  const [distance, setDistance] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [avgSpeed, setAvgSpeed] = useState(0);
  const lastPosition = useRef<{ latitude: number; longitude: number } | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const totalDistance = useRef(0);
  const startTime = useRef<number | null>(null);

  const isNavigating = useMapStore((state) => state.isNavigating);
  const userLocation = useMapStore((state) => state.userLocation);
  const { endCurrentRide } = useRidesStore();

  // Timer
  useEffect(() => {
    if (isNavigating) {
      startTime.current = Date.now();
      intervalRef.current = setInterval(() => {
        if (startTime.current !== null) {
          setElapsed(Math.floor((Date.now() - startTime.current) / 1000));
        }
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isNavigating]);

  // Distance tracking
  useEffect(() => {
    if (!isNavigating || !userLocation) return;
    
    if (lastPosition.current) {
      const d = haversineDistance(
        lastPosition.current.latitude, lastPosition.current.longitude,
        userLocation.latitude, userLocation.longitude
      );
      totalDistance.current += d;
      setDistance(totalDistance.current);
      
      const elapsedSec = startTime.current !== null ? (Date.now() - startTime.current) / 1000 : 0;
      if (elapsedSec > 0) {
        setAvgSpeed(totalDistance.current / elapsedSec);
      }
    }
    
    lastPosition.current = userLocation;
  }, [userLocation, isNavigating]);

  const stopTracking = async () => {
    const finalElapsed = startTime.current !== null ? (Date.now() - startTime.current) / 1000 : 0;
    const finalAvgSpeed = finalElapsed > 0 ? totalDistance.current / finalElapsed : 0;
    await endCurrentRide(totalDistance.current, finalAvgSpeed);
    totalDistance.current = 0;
    lastPosition.current = null;
    startTime.current = null;
    setDistance(0);
    setElapsed(0);
    setAvgSpeed(0);
  };

  return { distance, elapsed, avgSpeed, stopTracking };
}
