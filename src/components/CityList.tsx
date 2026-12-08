import type { CityOption } from "../utils/cities";
import styles from "./CityList.module.css";

interface CityListProps {
  cities: CityOption[];
  onSelect: (city: CityOption) => void;
}

export function CityList({ cities, onSelect }: CityListProps) {
  return (
    <ul className={styles.list}>
      {cities.map((city, i) => (
        <li key={city.id}>
          <button
            className={styles.item}
            style={{ animationDelay: `${i * 40}ms` }}
            type="button"
            onClick={() => onSelect(city)}
          >
            {city.label}
          </button>
        </li>
      ))}
    </ul>
  );
}
