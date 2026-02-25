import { useState, useEffect } from 'react';
import FilterBar from './components/FilterBar';
import List from './components/List';

const API_URL =
  'https://raw.githubusercontent.com/devchallenges-io/web-project-ideas/main/front-end-projects/data/simple-coffee-listing-data.json';

/**
 * App — raíz de la aplicación.
 * Gestiona el estado global: lista de cafés, filtro activo y carga.
 * Aplica Lifting State Up: el filtro se eleva aquí y se pasa a FilterBar.
 */
function App() {
  const [coffees, setCoffees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all'); // 'all' | 'available'

  // Efecto secundario: obtener datos de la API al montar el componente
  useEffect(() => {
    let cancelled = false;

    async function fetchCoffees() {
      try {
        setLoading(true);
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const data = await response.json();
        if (!cancelled) {
          setCoffees(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchCoffees();

    return () => {
      cancelled = true;
    };
  }, []);

  // Lógica de filtrado (Lifting State Up)
  const filteredCoffees =
    filter === 'available'
      ? coffees.filter((c) => c.available)
      : coffees;

  return (
    <div className="app">
      {/* Sección Hero */}
      <header className="hero">
        <div className="hero__inner">
          <div className="hero__badge">
            <span>☕</span>
            <span>Carta de Cafés</span>
          </div>
          <h1 className="hero__title">
            Nuestro Menú de<br />
            <span>Café Especial</span>
          </h1>
          <p className="hero__subtitle">
            Explora nuestra cuidadosa selección de granos premium, preparados
            para deleitarte con cada sorbo.
          </p>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="main-content">
        <section className="content-card">
          {/* FilterBar — Lifting State Up */}
          <FilterBar filter={filter} onFilterChange={setFilter} />

          {/* Error */}
          {error && !loading && (
            <p style={{ color: '#e07070', textAlign: 'center', padding: '24px' }}>
              ⚠️ Error al cargar los datos: {error}
            </p>
          )}

          {/* Lista de cafés */}
          <List coffees={filteredCoffees} isLoading={loading} />
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>
          Reto: <a href="https://devchallenges.io" target="_blank" rel="noreferrer">devChallenges.io</a>
          &nbsp;—&nbsp;Simple Coffee Listing
        </p>
      </footer>
    </div>
  );
}

export default App;
