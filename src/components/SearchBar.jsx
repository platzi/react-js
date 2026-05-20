export function SearchBar({ value, onChange }) {
  return (
    <section className="search-section">
      <label>
        Ciudad
        <input
          type="text"
          placeholder="Santiago, Chile"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      </label>
      <label>
        Tipo
        <input type="text" placeholder="Apartamento" />
      </label>
      <label>
        Huéspedes
        <input type="number" placeholder="2" />
      </label>
      <button>Buscar</button>
    </section>
  );
}
