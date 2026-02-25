import PropTypes from 'prop-types';

/**
 * FilterBar
 * Muestra botones para filtrar por "Todos" o "Disponibles".
 * Implementa forma controlada: recibe `filter` y `onFilterChange` por props.
 */
function FilterBar({ filter, onFilterChange }) {
  return (
    <div className="filter-bar" role="group" aria-label="Filtrar cafés">
      <span className="filter-bar__label">Filtrar:</span>
      <button
        id="filter-all"
        className={`filter-btn${filter === 'all' ? ' filter-btn--active' : ''}`}
        onClick={() => onFilterChange('all')}
        aria-pressed={filter === 'all'}
      >
        Todos los Cafés
      </button>
      <button
        id="filter-available"
        className={`filter-btn${filter === 'available' ? ' filter-btn--active' : ''}`}
        onClick={() => onFilterChange('available')}
        aria-pressed={filter === 'available'}
      >
        Disponibles Ahora
      </button>
    </div>
  );
}

FilterBar.propTypes = {
  filter: PropTypes.oneOf(['all', 'available']).isRequired,
  onFilterChange: PropTypes.func.isRequired,
};

export default FilterBar;
