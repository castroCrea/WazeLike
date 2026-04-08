import { useState, useEffect, useRef } from 'react';
import * as Location from 'expo-location';
import { useMapStore } from '../features/map/useMapStore';

export function useLocation() {
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [speed, setSpeed] = useState<number>(0);
  const [heading, setHeading] = useState<number>(0);
  const setUserLocation = useMapStore((state) => state.setUserLocation);
  const watchRef = useRef<Location.LocationSubscription | null>(null);

  useEffect(() => {
    let mounted = true;

    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Location permission denied');
        return;
      }

      watchRef.current = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: 1000,
          distanceInterval: 5,
        },
        (loc) => {
          if (!mounted) return;
          setUserLocation({
            latitude: loc.coords.latitude,
            longitude: loc.coords.longitude,
          });
          setSpeed(loc.coords.speed ?? 0);
          setHeading(loc.coords.heading ?? 0);
        }
      );
    })();

    return () => {
      mounted = false;
      watchRef.current?.remove();
    };
  }, [setUserLocation]);

  return { speed, heading, errorMsg };
}
