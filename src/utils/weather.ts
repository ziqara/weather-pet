interface WeatherInfo {
  icon: string;
  text: string;
}

interface WeatherRules extends WeatherInfo {
  from: number;
  to: number;
}

const RULES: WeatherRules[] = [
  { from: 0, to: 0, icon: "☀️", text: "Ясно" },
  { from: 1, to: 3, icon: "⛅", text: "Облачно" },
  { from: 45, to: 48, icon: "🌫️", text: "Туман" },
  { from: 51, to: 57, icon: "🌦️", text: "Морось" },
  { from: 61, to: 67, icon: "🌧️", text: "Дождь" },
  { from: 71, to: 77, icon: "🌨️", text: "Снег" },
  { from: 80, to: 82, icon: "🌧️", text: "Ливень" },
  { from: 85, to: 86, icon: "❄️", text: "Снегопад" },
  { from: 95, to: 99, icon: "⛈️", text: "Гроза" },
];

export function weatherInfo(code: number): WeatherInfo {
  const rule = RULES.find((r) => r.from <= code && code <= r.to);
  if (!rule) return { icon: "❔", text: "Неизвестно" };
  return rule;
}

export function formatTemp(temp: number): string {
  const t = Math.round(temp);
  return t > 0 ? `+${t}°` : `${t}°`;
}
