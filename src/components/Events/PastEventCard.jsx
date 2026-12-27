import React from "react";

export const ArrowUpRight = () => (
    <svg
        aria-hidden="true"
        className="pe-arrow"
        fill="none"
        height="12"
        viewBox="0 0 12 12"
        width="12"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M2.25 9.75L9.5 2.5M4.25 2.5H9.5V7.75"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.35"
        />
    </svg>
);

const PastEventCard = ({
    event,
    variant = "grid",
    onExplore,
    onSelect,
    style,
}) => {
    const isSide = variant === "side";
    const description =
        variant === "grid" ? event.description : event.shortDescription;

    const handleCardClick = () => {
        if (isSide && onSelect) {
            onSelect();
        }
    };

    return (
        <article
            className={`pe-card pe-card--${variant} ${event.imageClass || ""}`}
            style={style}
            onClick={handleCardClick}
        >
            <div className={`pe-media ${event.imageClass || ""}`}>
                <img
                    alt={event.imageAlt || event.title}
                    draggable="false"
                    loading={variant === "grid" ? "lazy" : "eager"}
                    src={event.image}
                />
            </div>

            <h3 className="pe-title">{event.title}</h3>
            <p className="pe-desc">{description}</p>

            <button
                aria-label={`Explore ${event.title}`}
                className="pe-explore"
                onClick={(clickEvent) => {
                    clickEvent.stopPropagation();
                    if (isSide && onSelect) {
                        onSelect();
                    }
                    if (onExplore) {
                        onExplore(event);
                    }
                }}
                type="button"
            >
                <span>Explore Event</span>
                <ArrowUpRight />
            </button>
        </article>
    );
};

export default PastEventCard;
