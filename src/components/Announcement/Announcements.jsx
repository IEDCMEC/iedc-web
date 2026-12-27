import React from "react";
import Cards from "./Cards";
import "../../css/announcements.css";

export default function Announcements({ id, title, link, summary }) {
    return (
        <article className="announcement-box" aria-labelledby={`announcement-title-${id}`}>
            <h3 className="announcement-title" id={`announcement-title-${id}`}>
                {title || "Announcement"}
            </h3>
            <Cards summary={summary} link={link} />
        </article>
    );
}
