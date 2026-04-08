import { useCallback } from 'react';
import { useMapStore } from '../features/map/useMapStore';
import { useRidesStore } from '../features/rides/useRidesStore';
import { getRoute, getRouteWithWaypoints } from '../services/api/openRouteService';

function generateWaypoints(
  start: { latitude: number; longitude: number },
  end: { latitude: number; longitude: number },
  count: number = 2
): Array<[number, number]> {
  const waypoints: Array<[number, number]> = [];
  for (let i = 0; i < count; i++) {
    const t = (i + 1) / (count + 1);
    const lat = start.latitude + t * (end.latitude - start.latitude) + (Math.random() - 0.5) * 0.05;
    const lon = start.longitude + t * (end.longitude - start.longitude) + (Math.random() - 0.5) * 0.05;
    waypoints.push([lon, lat]);
  }
  return waypoints;
}

export function useNavigation() {
  const { userLocation, destination, mode, setRoute, setIsNavigating } = useMapStore();
  const { startCurrentRide } = useRidesStore();

  const startNavigation = useCallback(async () => {
    if (!userLocation || !destination) return;

    const start: [number, number] = [userLocation.longitude, userLocation.latitude];
    const end: [number, number] = [destination.coordinate.longitude, destination.coordinate.latitude];

    try {
      let routeData;
      if (mode === 'wander') {
        const waypoints = generateWaypoints(userLocation, destination.coordinate);
        routeData = await getRouteWithWaypoints([start, ...waypoints, end]);
      } else {
        routeData = await getRoute(start, end, 'driving-car', false);
      }

      setRoute(routeData);
      setIsNavigating(true);
      startCurrentRide(mode, destination.name);
    } catch (error) {
      console.error('Navigation failed:', error);
      throw error;
    }
  }, [userLocation, destination, mode, setRoute, setIsNavigating, startCurrentRide]);

  return { startNavigation };
}
