import type { Forecast } from "../api/openMeteo";
import { formatTemp, weatherInfo } from "../utils/weather";
import { WeatherIcon } from "./WeatherIcon";
import styles from "./CurrentCard.module.css";

interface CurrentCardProps {
  forecast: Forecast;
}
export function CurrentCard({ forecast }: CurrentCardProps) {
  const info = weatherInfo(forecast.current.weather_code);
  return (
    <section className={styles.card}>
      <p className={styles.label}>Сейчас</p>
      <div className={styles.icon}>
        <WeatherIcon kind={info.kind} />
      </div>
      <p className={styles.temp}>
        {formatTemp(forecast.current.temperature_2m)}
      </p>
      <div className={styles.details}>
        <p className={styles.text}>{info.text}</p>
        <p className={styles.wind}>
          Ветер {forecast.current.wind_speed_10m} км/ч
        </p>
      </div>
    </section>
  );
}
