import React from "react";

export default function Cards({ summary, link }) {
    return (
        <div className="announcement-card-content">
            <p className="announcement-summary">
                {summary || "Details for this announcement will be available soon."}
            </p>
            {link && (
                <a className="announcement-link" href={link}>
                    Read More
                </a>
            )}
        </div>
    );
}
