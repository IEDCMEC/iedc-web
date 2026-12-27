import React from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import "../css/notFound.css";

export default function NotFound() {
    return (
        <main className="missing-page">
            <div className="missing-card">
                <h1>Oops, Page Not Found!</h1>
                <Link to="/">Back To Homepage <FiArrowRight aria-hidden="true" /></Link>
            </div>
        </main>
    );
}
