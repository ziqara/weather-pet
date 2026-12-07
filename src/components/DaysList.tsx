import { weekdayRu, type Day } from "../utils/days";
import { formatTemp, weatherInfo } from "../utils/weather";

interface DaysListProps {
  days: Day[];
}

export function DaysList({ days }: DaysListProps) {
  return (
    <ul>
      {days.map((day) => (
        <li key={day.date}>
          {weekdayRu(day.date)} {weatherInfo(day.code).icon}{" "}
          {formatTemp(day.max)} / {formatTemp(day.min)}
        </li>
      ))}
    </ul>
  );
}
