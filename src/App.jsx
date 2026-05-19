import { useState } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { SearchBar } from "./components/SearchBar";
import { PropertyList } from "./components/PropertyList";
import { properties } from "./data/properties";

function App() {
  const [search, setSearch] = useState("");

  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <Hero />

        <p>Búsqueda actual: {search}</p>

        <SearchBar value={search} onChange={setSearch} />
        <button onClick={() => setSearch("")}>Limpiar búsqueda</button>
        <PropertyList properties={properties} />
      </main>
    </div>
  );
}

export default App;
