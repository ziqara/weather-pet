import { useEffect, useState } from "react";
import type { CityOption } from "../utils/cities";
import type { LoadStatus } from "../utils/status";
import { searchCity } from "../api/openMeteo";

interface SearchBoxProps {
  onSelect: (city: CityOption) => void;
}

export function SearchBox({ onSelect }: SearchBoxProps) {
  const [query, setQuery] = useState<string>("");
  const [cities, setCities] = useState<CityOption[]>([]);
  const [status, setStatus] = useState<LoadStatus>("idle");
  const [attempt, setAttempt] = useState<number>(0);

  useEffect(() => {
    let ignore = false;
    if (query.trim().length < 2) return;
    const id = setTimeout(() => {
      setStatus("loading");
      searchCity(query)
        .then((data) => {
          if (ignore) return;
          setCities(data);
        })
        .then(() => {
          if (ignore) return;
          setStatus("done");
        })
        .catch(() => {
          if (ignore) return;
          setStatus("error");
          setCities([]);
        });
    }, 400);
    return () => {
      ignore = true;
      clearTimeout(id);
    };
  }, [query, attempt]);

  return (
    <>
      <input
        type="text"
        placeholder="Город"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {query.trim().length >= 2 && (
        <>
          {status === "loading" && <p>Ищем…</p>}
          {status === "error" && (
            <>
              <p>Не удалось загрузить</p>
              <button
                type="button"
                onClick={() => setAttempt((prev) => prev + 1)}
              >
                Повторить
              </button>
            </>
          )}
          {status === "done" && cities.length === 0 && <p>Город не найден</p>}

          <ul>
            {cities.map((city) => (
              <li key={city.id}>
                <button
                  type="button"
                  onClick={() => {
                    setCities([]);
                    setStatus("idle");
                    onSelect(city);
                  }}
                >
                  {city.label}
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
