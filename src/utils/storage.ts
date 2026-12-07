import type { CityOption } from "./cities";

export const SAVED_CITY_KEY = "weather-pet:city";

export function isCityOption(x: unknown): x is CityOption {
  return (
    typeof x === "object" &&
    x !== null &&
    "id" in x &&
    "label" in x &&
    "lat" in x &&
    "lon" in x &&
    typeof x.id === "number" &&
    typeof x.label === "string" &&
    typeof x.lat === "number" &&
    typeof x.lon === "number"
  );
}

export function parseSavedCity(raw: string | null): CityOption | null {
  if (raw === null) return null;
  try {
    const data: unknown = JSON.parse(raw);
    return isCityOption(data) ? data : null;
  } catch {
    return null;
  }
}
