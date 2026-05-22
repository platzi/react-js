import { useEffect, useState } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { SearchBar } from "./components/SearchBar";
import { PropertyList } from "./components/PropertyList";
import { properties } from "./data/properties";

function App() {
  const [city, setCity] = useState("");
  const [search, setSearch] = useState("");
  const [propertiesFromAPI, setPropertiesFromAPI] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const timerId = setTimeout(() => {
      try {
        setPropertiesFromAPI(properties);
      } catch {
        setError("No pudimos cargar las propiedades.");
      } finally {
        setIsLoading(false);
      }
    }, 4000);

    return () => clearTimeout(timerId);
  }, []);

  const filteredProperties = propertiesFromAPI.filter((property) => {
    const searchText = search.toLowerCase();

    return (
      property.title.toLowerCase().includes(searchText) ||
      property.location.toLowerCase().includes(searchText) ||
      property.type.toLowerCase().includes(searchText)
    );
  });

  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <Hero />

        <SearchBar
          value={city}
          searchedValue={search}
          onChange={setCity}
          onSearch={setSearch}
          onClear={() => {
            setCity("");
            setSearch("");
          }}
        />
        {isLoading && <p>Cargando propiedades...</p>}

        {error && <p>{error}</p>}

        {!isLoading && !error && (
          <PropertyList properties={filteredProperties} />
        )}
      </main>
    </div>
  );
}

export default App;
