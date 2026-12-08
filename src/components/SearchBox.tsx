import { useEffect, useState } from "react";
import type { CityOption } from "../utils/cities";
import type { LoadStatus } from "../utils/status";
import { searchCity } from "../api/openMeteo";
import { CityList } from "./CityList";
import styles from "./SearchBox.module.css";

interface SearchBoxProps {
  onSelect: (city: CityOption) => void;
}

export function SearchBox({ onSelect }: SearchBoxProps) {
  const [query, setQuery] = useState<string>("");
  const [cities, setCities] = useState<CityOption[]>([]);
  const [status, setStatus] = useState<LoadStatus>("idle");
  const [attempt, setAttempt] = useState<number>(0);

  function handleSelect(city: CityOption) {
    setCities([]);
    setStatus("idle");
    onSelect(city);
  }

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
      <div className={styles.form}>
        <button type="button">
          <svg
            width="17"
            height="16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M7.667 12.667A5.333 5.333 0 107.667 2a5.333 5.333 0 000 10.667zM14.334 14l-2.9-2.9"
              stroke="currentColor"
              strokeWidth="1.333"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <input
          type="text"
          placeholder="Напишите город"
          className={styles.input}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button
          className={styles.reset}
          type="button"
          onClick={() => setQuery("")}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      {query.trim().length >= 2 && (
        <>
          {status === "loading" && (
            <p className="status">
              <span className="spinner" />
              Ищем…
            </p>
          )}
          {status === "error" && (
            <div className="status">
              <span>Не удалось загрузить</span>
              <button
                type="button"
                className="glassButton"
                onClick={() => setAttempt((prev) => prev + 1)}
              >
                Повторить
              </button>
            </div>
          )}
          {status === "done" && cities.length === 0 && (
            <p className="status">Город не найден</p>
          )}

          <CityList cities={cities} onSelect={handleSelect} />
        </>
      )}
    </>
  );
}
