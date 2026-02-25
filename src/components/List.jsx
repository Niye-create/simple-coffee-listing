import PropTypes from 'prop-types';
import Card from './Card';
import SkeletonCard from './SkeletonCard';
import EmptyState from './EmptyState';

const SKELETON_COUNT = 6;

/**
 * List
 * Mapea el arreglo de cafés hacia Cards o Skeletons durante la carga.
 * Props: coffees (array), isLoading (bool)
 */
function List({ coffees, isLoading }) {
    if (isLoading) {
        return (
            <div className="coffee-grid" aria-busy="true" aria-label="Cargando cafés…">
                {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
                    <SkeletonCard key={i} />
                ))}
            </div>
        );
    }

    if (coffees.length === 0) {
        return (
            <div className="coffee-grid">
                <EmptyState />
            </div>
        );
    }

    return (
        <div className="coffee-grid">
            {coffees.map((coffee) => (
                <Card key={coffee.id} {...coffee} />
            ))}
        </div>
    );
}

List.propTypes = {
    coffees: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.number.isRequired,
            name: PropTypes.string.isRequired,
            image: PropTypes.string.isRequired,
            price: PropTypes.string.isRequired,
            rating: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
            votes: PropTypes.number.isRequired,
            popular: PropTypes.bool.isRequired,
            available: PropTypes.bool.isRequired,
        })
    ).isRequired,
    isLoading: PropTypes.bool.isRequired,
};

export default List;
