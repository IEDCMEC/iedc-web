import React, { useState } from "react";
import { Link } from "react-router-dom";
import PastEventCard from "./PastEventCard";
import PastEventModal from "./PastEventModal";
import { featuredPastEvents } from "./pastEventsData";
import "../../css/past-events.css";

const PastEventsSection = () => {
    const [activeIndex, setActiveIndex] = useState(1);
    const [selectedEvent, setSelectedEvent] = useState(null);

    const total = featuredPastEvents.length;
    const previousIndex = (activeIndex + total - 1) % total;
    const nextIndex = (activeIndex + 1) % total;

    const slides = [
        { event: featuredPastEvents[previousIndex], variant: "side", index: previousIndex },
        { event: featuredPastEvents[activeIndex], variant: "active", index: activeIndex },
        { event: featuredPastEvents[nextIndex], variant: "side", index: nextIndex },
    ];

    return (
        <section
            aria-labelledby="past-events-heading"
            className="pe-section"
            id="events"
        >
            <div className="pe-section-inner">
                <h2 className="pe-heading" id="past-events-heading">
                    Past Events
                </h2>

                <div className="pe-carousel" key={activeIndex}>
                    {slides.map(({ event, variant, index }) => (
                        <PastEventCard
                            event={event}
                            key={`${variant}-${event.id}`}
                            onExplore={(selected) => setSelectedEvent(selected)}
                            onSelect={
                                variant === "side" ? () => setActiveIndex(index) : undefined
                            }
                            variant={variant}
                        />
                    ))}
                </div>

                <div
                    aria-label="Past events carousel pagination"
                    className="pe-dots "
                    role="tablist"
                >
                    {featuredPastEvents.map((event, index) => (
                        <button
                            aria-label={`Show ${event.title}`}
                            aria-selected={index === activeIndex}
                            className={`pe-dot ${index === activeIndex ? "is-active" : ""}`}
                            key={event.id}
                            onClick={() => setActiveIndex(index)}
                            role="tab"
                            type="button"
                        />
                    ))}
                </div>

                <div className="pe-see-all-wrap">
                    <Link className="pe-see-all" to="/past-events">
                        See All
                    </Link>
                </div>
            </div>

            <PastEventModal
                event={selectedEvent}
                onClose={() => setSelectedEvent(null)}
            />
        </section>
    );
};

export default PastEventsSection;
