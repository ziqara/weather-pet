import { useEffect, useState } from "react";
import type { CityOption } from "./utils/cities";
import { searchCity } from "./api/openMeteo";

type SearchStatus = "idle" | "loading" | "done" | "error";

function App() {
  const [query, setQuery] = useState<string>("");
  const [cities, setCities] = useState<CityOption[]>([]);
  const [selected, setSelected] = useState<CityOption | null>(null);
  const [status, setStatus] = useState<SearchStatus>("idle");

  useEffect(() => {
    if (query.trim().length < 2) return;
    const id = setTimeout(() => {
      setStatus("loading");
      searchCity(query)
        .then((data) => setCities(data))
        .then(() => setStatus("done"))
        .catch(() => setStatus("error"));
    }, 400);
    return () => clearTimeout(id);
  }, [query]);

  return (
    <main>
      <p>{status}</p>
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
