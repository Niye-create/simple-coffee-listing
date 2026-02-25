/**
 * SkeletonCard
 * Tarjeta de carga animada (shimmer) que se muestra mientras se obtienen datos.
 */
function SkeletonCard() {
    return (
        <div className="skeleton-card" aria-hidden="true">
            <div className="skeleton-card__image skeleton-base" />
            <div className="skeleton-card__body">
                <div className="skeleton-card__name skeleton-base" />
                <div className="skeleton-card__row skeleton-base" />
            </div>
        </div>
    );
}

export default SkeletonCard;
