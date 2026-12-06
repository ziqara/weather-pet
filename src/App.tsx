import { useEffect, useState } from "react";

function App() {
  const [query, setQuery] = useState<string>("");

  useEffect(() => {
    if (query.trim().length < 2) return;
    const id = setTimeout(() => {
      console.log("ищу:", query);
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
      <p>Ищем: {query}</p>
    </main>
  );
}

export default App;
