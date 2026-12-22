import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import "../../css/events-showcase.css";
import { pastEventFilters, pastEvents, upcomingEvents } from "./eventsData";

const PAST_EVENTS_PREVIEW_COUNT = 3;

const EmptyEventsState = ({ icon, title, message }) => (
    <div className="events-empty" role="status">
        <span className="events-empty-icon" aria-hidden="true">
            <i className="material-icons">{icon}</i>
        </span>
        <h5 className="events-empty-title">{title}</h5>
        <p className="events-empty-text">{message}</p>
    </div>
);

const EventModal = ({ event, onClose }) => (
    <div className="event-modal-overlay" onClick={onClose}>
        <div
            className="event-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="event-modal-title"
            onClick={(e) => e.stopPropagation()}
        >
            <button
                type="button"
                className="event-modal-close"
                aria-label="Close event details"
                onClick={onClose}
                autoFocus
            >
                <i className="material-icons" aria-hidden="true">
                    close
                </i>
            </button>

            <div
                className={`event-modal-hero ${
                    event.image ? "" : "event-modal-hero--graphic"
                }`}
            >
                {event.image ? (
                    <img src={event.image} alt={event.imageAlt || event.title} />
                ) : (
                    <i className="material-icons" aria-hidden="true">
                        {event.icon || "event"}
                    </i>
                )}
                <span className="event-modal-badge">{event.category}</span>
            </div>

            <div className="event-modal-body">
                <p className="event-kicker">
                    {event.tagline || event.status || "IEDC MEC Event"}
                </p>
                <h4 id="event-modal-title">{event.title}</h4>

                <div className="event-modal-meta">
                    <span className="event-chip">
                        <i className="material-icons" aria-hidden="true">
                            calendar_today
                        </i>
                        {event.dateLabel}
                    </span>
                    {event.time ? (
                        <span className="event-chip">
                            <i className="material-icons" aria-hidden="true">
                                schedule
                            </i>
                            {event.time}
                        </span>
                    ) : null}
                    {event.venue ? (
                        <span className="event-chip">
                            <i className="material-icons" aria-hidden="true">
                                place
                            </i>
                            {event.venue}
                        </span>
                    ) : null}
                    {event.status ? (
                        <span className="event-chip">
                            <i className="material-icons" aria-hidden="true">
                                verified
                            </i>
                            {event.status}
                        </span>
                    ) : null}
                </div>

                <p>{event.description || event.summary}</p>

                {event.speaker ? (
                    <>
                        <p className="event-modal-section-title">Speaker</p>
                        <p className="event-speaker">{event.speaker}</p>
                    </>
                ) : null}

                {event.highlights && event.highlights.length > 0 ? (
                    <>
                        <p className="event-modal-section-title">Highlights</p>
                        <ul className="event-highlights">
                            {event.highlights.map((highlight) => (
                                <li key={highlight}>{highlight}</li>
                            ))}
                        </ul>
                    </>
                ) : null}

                <div className="event-modal-footer">
                    {event.registerLink ? (
                        <a
                            className="event-btn event-btn--primary"
                            href={event.registerLink}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Register Now
                            <i className="material-icons" aria-hidden="true">
                                arrow_forward
                            </i>
                        </a>
                    ) : null}
                    <button
                        type="button"
                        className="event-btn event-btn--ghost"
                        onClick={onClose}
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    </div>
);

const EventsShowcase = () => {
    const [activeFilter, setActiveFilter] = useState("All");
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [showAllPast, setShowAllPast] = useState(false);

    useEffect(() => {
        if (!selectedEvent) {
            return undefined;
        }

        const handleKeyDown = (e) => {
            if (e.key === "Escape") {
                setSelectedEvent(null);
            }
        };

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [selectedEvent]);

    const visiblePastEvents = useMemo(
        () =>
            activeFilter === "All"
                ? pastEvents
                : pastEvents.filter((event) => event.filter === activeFilter),
        [activeFilter],
    );

    const displayedPastEvents = showAllPast
        ? visiblePastEvents
        : visiblePastEvents.slice(0, PAST_EVENTS_PREVIEW_COUNT);

    const hasMorePastEvents = visiblePastEvents.length > PAST_EVENTS_PREVIEW_COUNT;

    return (
        <section className="events-showcase" id="events" aria-labelledby="events-heading">
            <header className="events-header">
                 
                <h3 className="events-heading" id="events-heading">
                    Events
                </h3>
                <p className="events-lede">
                    Ideas become ventures when people meet. Explore what&apos;s coming up
                    at IEDC MEC, and revisit the moments that shaped our community.
                </p>
            </header>

            <div className="events-subhead">
                <h4>Upcoming Events</h4>
                <span className="events-count">
                    {String(upcomingEvents.length).padStart(2, "0")} scheduled
                </span>
            </div>

            {upcomingEvents.length === 0 ? (
                <EmptyEventsState
                    icon="campaign"
                    title="More events are coming soon"
                    message="We're planning something exciting. Stay tuned — new workshops, talks and opportunities will be announced here shortly."
                />
            ) : (
            <div className="upcoming-grid">
                {upcomingEvents.map((event, index) => (
                    <article
                        key={event.id}
                        className={`upcoming-card ${
                            event.featured ? "upcoming-card--featured" : ""
                        }`}
                        style={{ animationDelay: `${index * 90}ms` }}
                    >
                        {event.featured ? (
                            <span className="featured-ornament" aria-hidden="true" />
                        ) : null}

                        <div className="upcoming-card-top">
                            <span className="event-category">{event.category}</span>
                            {/* <span
                                className={`event-status event-status--${
                                    event.statusTone || "open"
                                }`}
                            >
                                <span className="status-dot" aria-hidden="true" />
                                {event.status}
                            </span> */}
                        </div>

                        <div className="upcoming-card-main">
                            <div className="event-date" aria-label={event.dateLabel}>
                                <span className="event-day">{event.day}</span>
                                <span className="event-month">{event.month}</span>
                            </div>

                            <div className="event-content">
                                <p className="event-kicker">{event.tagline}</p>
                                <h4 className="event-title">{event.title}</h4>
                                <p className="event-summary">{event.summary}</p>
                                <ul className="event-meta">
                                    <li>
                                        <i className="material-icons" aria-hidden="true">
                                            schedule
                                        </i>
                                        {event.time}
                                    </li>
                                    <li>
                                        <i className="material-icons" aria-hidden="true">
                                            place
                                        </i>
                                        {event.venue}
                                    </li>
                                </ul>
                            </div>
                        </div>

                        <div className="upcoming-card-footer">
                            {event.registerLink ? (
                                <a
                                    className="event-btn event-btn--primary"
                                    href={event.registerLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Register Now
                                    <i className="material-icons" aria-hidden="true">
                                        arrow_forward
                                    </i>
                                </a>
                            ) : null}
                            <button
                                type="button"
                                className="event-btn event-btn--ghost"
                                onClick={() => setSelectedEvent(event)}
                            >
                                Event Details
                            </button>
                        </div>
                    </article>
                ))}
            </div>
            )}

            {pastEvents.length > 0 ? (
                <>
                    <div className="events-subhead events-subhead--past" id="past-events">
                        <h4>Past Events</h4>
                        <span className="events-count">
                            {String(pastEvents.length).padStart(2, "0")} moments
                        </span>
                    </div>

                    <div className="past-events-toolbar">
                        <p className="past-events-note">
                            A look back at the talks, workshops and community moments that
                            continue to shape IEDC MEC.
                        </p>
                        <div
                            className="event-filters"
                            role="group"
                            aria-label="Filter past events"
                        >
                            {pastEventFilters.map((filter) => (
                                <button
                                    key={filter}
                                    type="button"
                                    className={`event-filter ${
                                        activeFilter === filter ? "is-active" : ""
                                    }`}
                                    aria-pressed={activeFilter === filter}
                                    onClick={() => {
                                        setActiveFilter(filter);
                                        setShowAllPast(false);
                                    }}
                                >
                                    {filter}
                                </button>
                            ))}
                        </div>
                    </div>

                    {displayedPastEvents.length === 0 ? (
                        <EmptyEventsState
                            icon="history_edu"
                            title={`No ${activeFilter.toLowerCase()} events to show yet`}
                            message="There's nothing here right now, but we're busy curating more memorable moments. Check back soon to relive them with us."
                        />
                    ) : (
                        <div className="past-events-grid">
                            {displayedPastEvents.map((event, index) => (
                                <article
                                    key={`${activeFilter}-${event.id}`}
                                    className="past-event-card"
                                    style={{ animationDelay: `${index * 70}ms` }}
                                    onClick={() => setSelectedEvent(event)}
                                >
                                    <div className="past-event-media">
                                        <img
                                            src={event.image}
                                            alt={event.imageAlt || event.title}
                                            loading="lazy"
                                        />
                                    </div>

                                    <div className="past-event-body">
                                        <div className="past-event-meta">
                                            <span className="past-event-tag">{event.category}</span>
                                            <span className="past-event-date">
                                                <i className="material-icons" aria-hidden="true">
                                                    calendar_today
                                                </i>
                                                {event.shortDate}
                                            </span>
                                        </div>
                                        <h5>{event.title}</h5>
                                        <p>{event.summary}</p>
                                        <button
                                            type="button"
                                            className="past-event-link"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setSelectedEvent(event);
                                            }}
                                            aria-label={`View details for ${event.title}`}
                                        >
                                            View details
                                            <i className="material-icons" aria-hidden="true">
                                                north_east
                                            </i>
                                        </button>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}

                    {hasMorePastEvents && !showAllPast ? (
                        <div className="past-events-more">
                            <button
                                type="button"
                                className="event-btn event-btn--ghost"
                                onClick={() => setShowAllPast(true)}
                            >
                                Explore all {visiblePastEvents.length} events
                                <i className="material-icons" aria-hidden="true">
                                    expand_more
                                </i>
                            </button>
                        </div>
                    ) : null}
                </>
            ) : null}

            {selectedEvent
                ? createPortal(
                      <EventModal
                          event={selectedEvent}
                          onClose={() => setSelectedEvent(null)}
                      />,
                      document.body,
                  )
                : null}
        </section>
    );
};

export default EventsShowcase;
