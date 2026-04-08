const ORS_API_KEY = process.env.EXPO_PUBLIC_ORS_API_KEY || 'demo';
const BASE_URL = 'https://api.openrouteservice.org/v2';

export interface RouteResult {
  coordinates: Array<{ latitude: number; longitude: number }>;
  distance: number; // meters
  duration: number; // seconds
}

export async function getRoute(
  start: [number, number], // [lon, lat]
  end: [number, number],   // [lon, lat]
  profile: 'driving-car' | 'cycling-regular' = 'driving-car',
  wanderMode: boolean = false
): Promise<RouteResult> {
  const body: Record<string, unknown> = {
    coordinates: [start, end],
  };
  
  if (wanderMode) {
    body.options = { avoid_features: ['highways'] };
  }

  const response = await fetch(`${BASE_URL}/directions/${profile}/geojson`, {
    method: 'POST',
    headers: {
      'Authorization': ORS_API_KEY,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) throw new Error(`ORS API error: ${response.status}`);
  
  const data = await response.json();
  const feature = data.features[0];
  const coords = feature.geometry.coordinates.map(([lon, lat]: [number, number]) => ({
    latitude: lat,
    longitude: lon,
  }));
  
  return {
    coordinates: coords,
    distance: feature.properties.summary.distance,
    duration: feature.properties.summary.duration,
  };
}

export async function getRouteWithWaypoints(
  waypoints: Array<[number, number]>,
  profile: 'driving-car' | 'cycling-regular' = 'cycling-regular'
): Promise<RouteResult> {
  const body = {
    coordinates: waypoints,
    options: { avoid_features: ['highways'] },
  };

  const response = await fetch(`${BASE_URL}/directions/${profile}/geojson`, {
    method: 'POST',
    headers: {
      'Authorization': ORS_API_KEY,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) throw new Error(`ORS API error: ${response.status}`);
  
  const data = await response.json();
  const feature = data.features[0];
  const coords = feature.geometry.coordinates.map(([lon, lat]: [number, number]) => ({
    latitude: lat,
    longitude: lon,
  }));
  
  return {
    coordinates: coords,
    distance: feature.properties.summary.distance,
    duration: feature.properties.summary.duration,
  };
}
