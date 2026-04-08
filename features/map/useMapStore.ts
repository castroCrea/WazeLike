import { create } from 'zustand';

export type NavigationMode = 'fast' | 'wander';

export interface Coordinate {
  latitude: number;
  longitude: number;
}

export interface RouteData {
  coordinates: Coordinate[];
  distance: number;
  duration: number;
}

interface MapState {
  userLocation: Coordinate | null;
  destination: { coordinate: Coordinate; name: string } | null;
  route: RouteData | null;
  mode: NavigationMode;
  isNavigating: boolean;
  setUserLocation: (location: Coordinate) => void;
  setDestination: (dest: { coordinate: Coordinate; name: string } | null) => void;
  setRoute: (route: RouteData | null) => void;
  setMode: (mode: NavigationMode) => void;
  setIsNavigating: (navigating: boolean) => void;
  clearNavigation: () => void;
}

export const useMapStore = create<MapState>((set) => ({
  userLocation: null,
  destination: null,
  route: null,
  mode: 'fast',
  isNavigating: false,
  setUserLocation: (location) => set({ userLocation: location }),
  setDestination: (dest) => set({ destination: dest }),
  setRoute: (route) => set({ route }),
  setMode: (mode) => set({ mode }),
  setIsNavigating: (isNavigating) => set({ isNavigating }),
  clearNavigation: () => set({ destination: null, route: null, isNavigating: false }),
}));
