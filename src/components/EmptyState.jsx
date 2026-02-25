/**
 * EmptyState
 * Mensaje amigable cuando no hay resultados tras filtrar por disponibilidad.
 */
function EmptyState() {
    return (
        <div className="empty-state" role="status" aria-live="polite">
            <div className="empty-state__icon">☕</div>
            <h2 className="empty-state__title">No hay cafés disponibles</h2>
            <p className="empty-state__desc">
                Todos nuestros cafés están temporalmente agotados. Vuelve pronto o revisa nuestra carta completa.
            </p>
        </div>
    );
}

export default EmptyState;
