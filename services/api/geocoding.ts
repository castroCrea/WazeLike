export interface GeocodingResult {
  lat: number;
  lon: number;
  displayName: string;
}

export async function searchLocation(query: string): Promise<GeocodingResult[]> {
  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5`;
  const response = await fetch(url, {
    headers: { 'User-Agent': 'WazeLike/1.0' },
  });
  
  if (!response.ok) throw new Error('Geocoding failed');
  
  const data = await response.json();
  return data.map((item: { lat: string; lon: string; display_name: string }) => ({
    lat: parseFloat(item.lat),
    lon: parseFloat(item.lon),
    displayName: item.display_name,
  }));
}
