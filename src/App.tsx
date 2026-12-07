import { useEffect, useState } from "react";
import type { CityOption } from "./utils/cities";
import { getForecast, searchCity, type Forecast } from "./api/openMeteo";
import { formatTemp, weatherInfo } from "./utils/weather";

type SearchStatus = "idle" | "loading" | "done" | "error";

function App() {
  const [query, setQuery] = useState<string>("");
  const [cities, setCities] = useState<CityOption[]>([]);
  const [selected, setSelected] = useState<CityOption | null>(null);
  const [status, setStatus] = useState<SearchStatus>("idle");
  const [attempt, setAttempt] = useState<number>(0);
  const [forecast, setForecast] = useState<Forecast | null>(null);
  const [forecastStatus, setForecastStatus] = useState<SearchStatus>("idle");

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

  const info = forecast ? weatherInfo(forecast.current.weather_code) : null;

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
        <section>
          <p>
            {info?.icon} {info?.text}
          </p>
          <p>{formatTemp(forecast.current.temperature_2m)}</p>
          <p>Ветер: {forecast.current.wind_speed_10m} км/ч</p>
        </section>
      )}
    </main>
  );
}

export default App;
