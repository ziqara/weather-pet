import { useEffect } from "react";
import { getForecast } from "./api/openMeteo";

function App() {
  useEffect(() => {
    getForecast(56.86, 35.9).then((forecast) => console.log(forecast));
  }, []);
  return (
    <main>
      <h1>Погода</h1>
    </main>
  );
}

export default App;
