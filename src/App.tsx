import { useEffect, useState } from "react";
import type { CityOption } from "./utils/cities";
import { getForecast, searchCity, type Forecast } from "./api/openMeteo";
import { CurrentCard } from "./components/CurrentCard";
import { toDays } from "./utils/days";
import { DaysList } from "./components/DaysList";
import { parseSavedCity, SAVED_CITY_KEY } from "./utils/storage";

type LoadStatus = "idle" | "loading" | "done" | "error";

function App() {
  const [query, setQuery] = useState<string>("");
  const [cities, setCities] = useState<CityOption[]>([]);
  const [selected, setSelected] = useState<CityOption | null>(() =>
    parseSavedCity(localStorage.getItem(SAVED_CITY_KEY)),
  );
  const [status, setStatus] = useState<LoadStatus>("idle");
  const [attempt, setAttempt] = useState<number>(0);
  const [forecast, setForecast] = useState<Forecast | null>(null);
  const [forecastStatus, setForecastStatus] = useState<LoadStatus>(
    selected ? "loading" : "idle",
  );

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

  useEffect(() => {
    let ignore = false;
    if (!selected) return;
    getForecast(selected.lat, selected.lon)
      .then((data) => {
        if (ignore) return;
        setForecastStatus("done");
        setForecast(data);
      })
      .catch(() => {
        if (ignore) return;
        setForecastStatus("error");
      });
    return () => {
      ignore = true;
    };
  }, [selected]);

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
                    setSelected(city);
                    setCities([]);
                    setStatus("idle");
                    setForecastStatus("loading");
                    localStorage.setItem(SAVED_CITY_KEY, JSON.stringify(city));
                  }}
                >
                  {city.label}
                </button>
              </li>
            ))}
          </ul>
        </>
      )}

      {selected && <p>Выбран: {selected.label}</p>}
      {forecastStatus === "loading" && <p>Загружаем прогноз…</p>}
      {forecastStatus === "error" && <p>Не удалось загрузить прогноз</p>}
      {forecastStatus === "done" && forecast && (
        <>
          <CurrentCard forecast={forecast} />
          <DaysList days={toDays(forecast.daily)} />
        </>
      )}
    </main>
  );
}

export default App;
