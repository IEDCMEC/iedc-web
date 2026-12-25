import React, { useState } from "react";
import { HashLink as HLink } from "react-router-hash-link";
import { useLocation } from "react-router-dom";
import "../css/navbar.css";

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();

    const links = [
        { id: 1, name: "HOME", to: "/#home", path: "/" },
        { id: 2, name: "CONTACT", to: "/#contact", path: "/" },
        { id: 3, name: "TEAM", to: "/team", path: "/team" },
        { id: 4, name: "CATALYST", to: "/catalyst", path: "/catalyst" },
        {
            id: 5,
            name: "PRE-INCUBATION",
            to: "/PreIncubation",
            path: "/PreIncubation",
        },
        {
            id: 6,
            name: "LEADER BOARD",
            to: "/leaderboard",
            path: "/leaderboard",
        },
    ];

    const isActive = (path) => location.pathname === path;

    const closeMenu = () => setMenuOpen(false);

    return (
        <header className="site-navbar">
            <nav className="custom-navbar">

                <button
                    className="mobile-menu-toggle"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                <div className="desktop-nav">
                    {links.map((link) => (
                        <HLink
                            key={link.id}
                            to={link.to}
                            smooth
                            className={`nav-item ${
                                isActive(link.path) &&
                                link.id !== 2
                                    ? "active"
                                    : ""
                            }`}
                        >
                            {link.name}
                        </HLink>
                    ))}

                    <a
                        href="https://github.com/IEDCMEC/projects/blob/main/README.md"
                        className="nav-item"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        PROJECTS
                    </a>

                    <a
                        href="https://collab.iedcmec.in/"
                        className="nav-item"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        IEDC COLLAB
                    </a>

                    <a
                        href="https://blog.iedcmec.in/"
                        className="nav-blog"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        BLOG
                    </a>
                </div>

                {menuOpen && (
                    <div className="mobile-nav">
                        {links.map((link) => (
                            <HLink
                                key={link.id}
                                to={link.to}
                                smooth
                                onClick={closeMenu}
                                className={`mobile-nav-item ${
                                    isActive(link.path) &&
                                    link.id !== 2
                                        ? "active"
                                        : ""
                                }`}
                            >
                                {link.name}
                            </HLink>
                        ))}

                        <a
                            href="https://github.com/IEDCMEC/projects/blob/main/README.md"
                            onClick={closeMenu}
                            className="mobile-nav-item"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            PROJECTS
                        </a>

                        <a
                            href="https://collab.iedcmec.in/"
                            onClick={closeMenu}
                            className="mobile-nav-item"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            IEDC COLLAB
                        </a>

                        <a
                            href="https://blog.iedcmec.in/"
                            onClick={closeMenu}
                            className="mobile-nav-item mobile-blog"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            BLOG
                        </a>
                    </div>
                )}

            </nav>
        </header>
    );
};

export default Navbar;
