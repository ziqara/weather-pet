// Какую анимированную иконку рисовать (components/WeatherIcon.tsx)
export type WeatherKind =
  | "clear"
  | "partly"
  | "fog"
  | "drizzle"
  | "rain"
  | "snow"
  | "showers"
  | "thunder"
  | "unknown";

interface WeatherInfo {
  icon: string;
  text: string;
  kind: WeatherKind;
}

interface WeatherRules extends WeatherInfo {
  from: number;
  to: number;
}

const RULES: WeatherRules[] = [
  { from: 0, to: 0, icon: "☀️", text: "Ясно", kind: "clear" },
  { from: 1, to: 3, icon: "⛅", text: "Облачно", kind: "partly" },
  { from: 45, to: 48, icon: "🌫️", text: "Туман", kind: "fog" },
  { from: 51, to: 57, icon: "🌦️", text: "Морось", kind: "drizzle" },
  { from: 61, to: 67, icon: "🌧️", text: "Дождь", kind: "rain" },
  { from: 71, to: 77, icon: "🌨️", text: "Снег", kind: "snow" },
  { from: 80, to: 82, icon: "🌧️", text: "Ливень", kind: "showers" },
  { from: 85, to: 86, icon: "❄️", text: "Снегопад", kind: "snow" },
  { from: 95, to: 99, icon: "⛈️", text: "Гроза", kind: "thunder" },
];

export function weatherInfo(code: number): WeatherInfo {
  const rule = RULES.find((r) => r.from <= code && code <= r.to);
  if (!rule) return { icon: "❔", text: "Неизвестно", kind: "unknown" };
  return rule;
}

export function formatTemp(temp: number): string {
  const t = Math.round(temp);
  return t > 0 ? `+${t}°` : `${t}°`;
}
