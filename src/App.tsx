import { useEffect, useState } from "react";
import type { CityOption } from "./utils/cities";
import { getForecast, type Forecast } from "./api/openMeteo";
import { CurrentCard } from "./components/CurrentCard";
import { toDays } from "./utils/days";
import { DaysList } from "./components/DaysList";
import { parseSavedCity, SAVED_CITY_KEY } from "./utils/storage";
import type { LoadStatus } from "./utils/status";
import { SearchBox } from "./components/SearchBox";
import { SelectedCity } from "./components/SelectedCity";
import { AnimatedHeight } from "./components/AnimatedHeight";
import "./index.css";

function App() {
  const [selected, setSelected] = useState<CityOption | null>(() =>
    parseSavedCity(localStorage.getItem(SAVED_CITY_KEY)),
  );
  const [forecast, setForecast] = useState<Forecast | null>(null);
  const [forecastStatus, setForecastStatus] = useState<LoadStatus>(
    selected ? "loading" : "idle",
  );

  function handleSelect(city: CityOption) {
    setSelected(city);
    setForecastStatus("loading");
    localStorage.setItem(SAVED_CITY_KEY, JSON.stringify(city));
  }

  function handleDelete() {
    setSelected(null);
    setForecastStatus("idle");
    localStorage.removeItem(SAVED_CITY_KEY);
  }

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
      <div id="background" aria-hidden="true" />
      <div className="bagde">
        <div className="panel">
          <AnimatedHeight>
            <h1>Погода</h1>
            <SearchBox onSelect={handleSelect} />

            {selected && (
              <SelectedCity selected={selected} onClear={handleDelete} />
            )}
            {forecastStatus === "loading" && (
              <p className="status">
                <span className="spinner" />
                Загружаем прогноз…
              </p>
            )}
            {forecastStatus === "error" && (
              <p className="status">Не удалось загрузить прогноз</p>
            )}
            {forecastStatus === "done" && forecast && (
              <>
                <CurrentCard forecast={forecast} />
                <DaysList days={toDays(forecast.daily)} />
              </>
            )}
          </AnimatedHeight>
        </div>
      </div>
    </main>
  );
}

export default App;
