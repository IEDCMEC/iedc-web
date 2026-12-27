import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import "../../css/past-events.css";

const PastEventModal = ({ event, onClose }) => {
    useEffect(() => {
        if (!event) {
            return undefined;
        }

        const handleKeyDown = (keyboardEvent) => {
            if (keyboardEvent.key === "Escape") {
                onClose();
            }
        };

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [event, onClose]);

    if (!event) {
        return null;
    }

    return createPortal(
        <div
            aria-labelledby="pe-modal-title"
            aria-modal="true"
            className="pe-modal-overlay"
            onClick={onClose}
            role="dialog"
        >
            <div className="pe-modal" onClick={(clickEvent) => clickEvent.stopPropagation()}>
                <div className="pe-modal-body">
                    <h3 id="pe-modal-title">{event.title}</h3>
                    <div className="pe-modal-meta">
                        <span>{event.date || "Date TBA"}</span>
                        <span>{event.venue || "Venue TBA"}</span>
                    </div>
                    <p>{event.description}</p>
                    <button
                        autoFocus
                        className="pe-modal-button"
                        onClick={onClose}
                        type="button"
                    >
                        Back
                    </button>
                </div>
            </div>
        </div>,
        document.body,
    );
};

export default PastEventModal;
