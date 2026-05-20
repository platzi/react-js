import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { SearchBar } from "./components/SearchBar";
import { PropertyList } from "./components/PropertyList";
import { properties } from "./data/properties";


function App() {
  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <Hero />

        <SearchBar />
        <PropertyList properties={properties} />
      </main>
    </div>
  );
}

export default App;
