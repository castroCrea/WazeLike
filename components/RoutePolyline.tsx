import React from 'react';
import { Polyline } from 'react-native-maps';
import { useMapStore } from '../features/map/useMapStore';

export default function RoutePolyline() {
  const route = useMapStore((state) => state.route);

  if (!route) return null;

  return (
    <Polyline
      coordinates={route.coordinates}
      strokeColor="#1E90FF"
      strokeWidth={4}
    />
  );
}
