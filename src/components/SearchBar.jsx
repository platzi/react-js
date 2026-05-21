export function SearchBar({ value, onChange }) {
  return (
    <section className="search-section">
      <label>
        Ciudad
        <span className="city-input-wrapper">
          <input
            type="text"
            placeholder="Santiago, Chile"
            value={value}
            onChange={(event) => onChange(event.target.value)}
          />
          {value && (
            <button
              className="clear-city-button"
              type="button"
              onClick={() => onChange("")}
            >
              ×
            </button>
          )}
        </span>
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
