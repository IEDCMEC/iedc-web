import React, { useState } from "react";
import PastEventCard from "./PastEventCard";
import PastEventModal from "./PastEventModal";
import { pastEvents } from "./pastEventsData";
import "../../css/past-events.css";

const PastEventsPage = () => {
    const [selectedEvent, setSelectedEvent] = useState(null);

    return (
        <main className="pe-page">
            <div className="pe-page-inner">
                <h1 className="pe-heading">Past Events</h1>

                <div className="pe-grid">
                    {pastEvents.map((event, index) => (
                        <PastEventCard
                            event={event}
                            key={event.id}
                            onExplore={(selected) => setSelectedEvent(selected)}
                            style={{ animationDelay: `${index * 70}ms` }}
                            variant="grid"
                        />
                    ))}
                </div>
            </div>

            <PastEventModal
                event={selectedEvent}
                onClose={() => setSelectedEvent(null)}
            />
        </main>
    );
};

export default PastEventsPage;
