import PropTypes from 'prop-types';

/**
 * Card
 * Tarjeta reutilizable que recibe los datos de un café por props.
 * Props: id, name, image, price, rating, votes, popular, available
 */
function StarIcon() {
    return (
        <svg
            className="star-icon"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            width="14"
            height="14"
            aria-hidden="true"
        >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
    );
}

function Card({ name, image, price, rating, votes, popular, available }) {
    const hasRating = rating !== null && rating !== undefined && votes > 0;
    const ratingNumber = typeof rating === 'string' ? parseFloat(rating) : rating;

    return (
        <article className={`card${!available ? ' card--unavailable' : ''}`}>
            {/* Imagen */}
            <div className="card__image-wrap">
                <img
                    className="card__image"
                    src={image}
                    alt={name}
                    loading="lazy"
                />
                {/* Badge popular */}
                {popular && (
                    <span className="card__popular">⭐ Popular</span>
                )}
                {/* Overlay de no disponible */}
                {!available && (
                    <div className="card__overlay">
                        <span className="card__sold-out">Sold Out</span>
                    </div>
                )}
            </div>

            {/* Cuerpo */}
            <div className="card__body">
                <div className="card__top">
                    <h3 className="card__name">{name}</h3>
                    <span className="card__price">{price}</span>
                </div>

                {/* Rating */}
                <div className="card__rating">
                    {hasRating ? (
                        <>
                            <div className="card__stars" aria-hidden="true">
                                <StarIcon />
                            </div>
                            <span className="card__rating-value">
                                {ratingNumber.toFixed(1)}
                            </span>
                            <span className="card__votes">({votes} votos)</span>
                        </>
                    ) : (
                        <span className="card__no-rating">Sin calificaciones aún</span>
                    )}
                </div>
            </div>
        </article>
    );
}

Card.propTypes = {
    name: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    price: PropTypes.string.isRequired,
    rating: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
    votes: PropTypes.number.isRequired,
    popular: PropTypes.bool.isRequired,
    available: PropTypes.bool.isRequired,
};

Card.defaultProps = {
    rating: null,
};

export default Card;
