export interface DailyRaw {
  time: string[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  weather_code: number[];
}

export interface Day {
  date: string;
  max: number;
  min: number;
  code: number;
}

export function toDays(daily: DailyRaw): Day[] {
  return daily.time.map((date, i) => ({
    date,
    max: daily.temperature_2m_max[i],
    min: daily.temperature_2m_min[i],
    code: daily.weather_code[i],
  }));
}

export function weekdayRu(date: string): string {
  return new Date(date + "T12:00:00").toLocaleDateString("ru-RU", {
    weekday: "short",
  });
}
