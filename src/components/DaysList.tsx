import { weekdayRu, type Day } from "../utils/days";
import { formatTemp, weatherInfo } from "../utils/weather";
import { WeatherIcon } from "./WeatherIcon";
import styles from "./DaysList.module.css";

interface DaysListProps {
  days: Day[];
}

export function DaysList({ days }: DaysListProps) {
  // Шкала температур: самый холодный и самый тёплый момент недели
  const weekMin = Math.min(...days.map((day) => day.min));
  const weekMax = Math.max(...days.map((day) => day.max));
  const range = weekMax - weekMin || 1;

  return (
    <ul className={styles.list}>
      {days.map((day, i) => (
        <li
          key={day.date}
          className={styles.row}
          style={{ animationDelay: `${i * 45}ms` }}
        >
          <span className={styles.day}>
            {i === 0 ? "Сегодня" : weekdayRu(day.date)}
          </span>
          <span className={styles.icon}>
            <WeatherIcon kind={weatherInfo(day.code).kind} />
          </span>
          <span className={styles.min}>{formatTemp(day.min)}</span>
          <span className={styles.bar}>
            <span
              className={styles.fill}
              style={{
                left: `${((day.min - weekMin) / range) * 100}%`,
                width: `${((day.max - day.min) / range) * 100}%`,
              }}
            />
          </span>
          <span className={styles.max}>{formatTemp(day.max)}</span>
        </li>
      ))}
    </ul>
  );
}
