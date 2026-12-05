import {
  type GeoResponse,
  type CityOption,
  parseCities,
} from "../utils/cities";
import { type DailyRaw } from "../utils/days";

export async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Ошибка ${res.status}`);
  return res.json();
}

export async function searchCity(name: string): Promise<CityOption[]> {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=5&language=ru`;
  const data = await getJson<GeoResponse>(url);
  return parseCities(data);
}

export interface Forecast {
  current: {
    temperature_2m: number;
    weather_code: number;
    wind_speed_10m: number;
  };
  daily: DailyRaw;
}

export function getForecast(lat: number, lon: number): Promise<Forecast> {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto`;
  return getJson<Forecast>(url);
}
