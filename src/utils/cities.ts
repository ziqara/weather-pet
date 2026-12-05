export interface GeoCity {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  admin1?: string;
}

export interface GeoResponse {
  results?: GeoCity[];
}

export interface CityOption {
  id: number;
  label: string;
  lat: number;
  lon: number;
}

export function cityLabel(city: GeoCity): string {
  return [city.name, city.admin1, city.country].filter(Boolean).join(", ");
}

export function parseCities(data: GeoResponse): CityOption[] {
  if (!data.results) return [];
  return data.results.map((city) => ({
    id: city.id,
    label: cityLabel(city),
    lat: city.latitude,
    lon: city.longitude,
  }));
}
