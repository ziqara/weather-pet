import type { CityOption } from "../utils/cities";

interface CityListProps {
  cities: CityOption[];
  onSelect: (city: CityOption) => void;
}

export function CityList({ cities, onSelect }: CityListProps) {
  return (
    <ul>
      {cities.map((city) => (
        <li key={city.id}>
          <button type="button" onClick={() => onSelect(city)}>
            {city.label}
          </button>
        </li>
      ))}
    </ul>
  );
}
