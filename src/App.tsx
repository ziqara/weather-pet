import { useEffect, useState } from "react";
import type { CityOption } from "./utils/cities";
import { searchCity } from "./api/openMeteo";

function App() {
  const [query, setQuery] = useState<string>("");
  const [cities, setCities] = useState<CityOption[]>([]);
  const [selected, setSelected] = useState<CityOption | null>(null);

  useEffect(() => {
    if (query.trim().length < 2) return;
    const id = setTimeout(() => {
      searchCity(query).then((data) => setCities(data));
    }, 400);
    return () => clearTimeout(id);
  }, [query]);

  return (
    <main>
      <h1>Погода</h1>
      <input
        type="text"
        placeholder="Город"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {query.trim().length >= 2 && (
        <ul>
          {cities.map((city) => (
            <li key={city.id}>
              <button
                type="button"
                onClick={() => {
                  setSelected(city);
                  setCities([]);
                }}
              >
                {city.label}
              </button>
            </li>
          ))}
        </ul>
      )}

      {selected && <p>Выбран: {selected.label}</p>}
    </main>
  );
}

export default App;
