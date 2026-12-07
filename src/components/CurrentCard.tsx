import type { Forecast } from "../api/openMeteo";
import { formatTemp, weatherInfo } from "../utils/weather";

interface CurrentCardProps {
  forecast: Forecast;
}
export function CurrentCard({ forecast }: CurrentCardProps) {
  const info = weatherInfo(forecast.current.weather_code);
  return (
    <section>
      <p>
        {info?.icon} {info?.text}
      </p>
      <p>{formatTemp(forecast.current.temperature_2m)}</p>
      <p>Ветер: {forecast.current.wind_speed_10m} км/ч</p>
    </section>
  );
}
