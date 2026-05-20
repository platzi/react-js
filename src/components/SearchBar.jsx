export function SearchBar({ value, onChange, onClear }) {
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
      <button onClick={value ? onClear : undefined}>
        {value ? "Limpiar" : "Buscar"}
      </button>
    </section>
  );
}
