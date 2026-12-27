import React from "react";
import { Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import "../css/notFound.css";

export default function NotFound() {
    return (
        <main className="missing-page">
            <strong>404</strong>
            <h1>Page not found</h1>
            <p>The page you’re looking for may have moved or no longer exists.</p>
            <Link to="/"><FiArrowLeft aria-hidden /> Back to home</Link>
        </main>
    );
}
