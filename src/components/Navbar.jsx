import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { HashLink as HLink } from "react-router-hash-link";
import "../css/navbar.css";

const SECTION_IDS = ["home", "contact"];

const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("home");
    const location = useLocation();

    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location.pathname, location.hash]);

    useEffect(() => {
        if (!isMobileMenuOpen) {
            return undefined;
        }

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setIsMobileMenuOpen(false);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isMobileMenuOpen]);

    useEffect(() => {
        if (location.pathname !== "/") {
            return undefined;
        }

        const updateActiveSection = () => {
            if (
                window.innerHeight + window.scrollY >=
                document.documentElement.scrollHeight - 20
            ) {
                setActiveSection("contact");
                return;
            }

            const triggerLine = window.innerHeight * 0.35;
            let current = "home";

            SECTION_IDS.forEach((id) => {
                const el = document.getElementById(id);
                if (el && el.getBoundingClientRect().top <= triggerLine) {
                    current = id;
                }
            });

            setActiveSection(current);
        };

        updateActiveSection();
        window.addEventListener("scroll", updateActiveSection, { passive: true });
        return () => window.removeEventListener("scroll", updateActiveSection);
    }, [location.pathname]);

    const isLinkActive = (to) => {
        const [path, hash] = to.split("#");
        if (hash) {
            if (location.pathname !== path) return false;
            return activeSection === hash;
        }
        return location.pathname.toLowerCase() === to.toLowerCase();
    };

    const closeMobileMenu = () => setIsMobileMenuOpen(false);

    const links = [
        { id: 1, name: "HOME", to: "/#home" },
        { id: 2, name: "CONTACT", to: "/#contact" },
        { id: 3, name: "TEAM", to: "/team" },
        { id: 4, name: "CATALYST", to: "/catalyst" },
        { id: 5, name: "PRE-INCUBATION", to: "/PreIncubation" },
        { id: 6, name: "LEADERBOARD", to: "/leaderboard" },
    ];

    const externalLinks = [
        {
            id: 7,
            name: "PROJECTS",
            to: "https://github.com/IEDCMEC/projects/blob/main/README.md",
        },
        {
            id: 8,
            name: "IEDC COLLAB",
            to: "https://collab.iedcmec.in/",
        },
    ];

    const blogLink = "https://blog.iedcmec.in/";

    return (
        <>
            <header className="site-navbar">
                <nav className="custom-navbar">
                    {/* Desktop Navigation */}
                    <div className="desktop-nav">
                        {links.map((link) => (
                            <HLink
                                key={link.id}
                                smooth
                                to={link.to}
                                className="nav-item"
                            >
                                {link.name}
                            </HLink>
                        ))}

                        {externalLinks.map((link) => (
                            <a
                                key={link.id}
                                href={link.to}
                                className="nav-item"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {link.name}
                            </a>
                        ))}

                        <a
                            href={blogLink}
                            className="nav-blog"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            BLOG
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        type="button"
                        className="mobile-menu-toggle"
                        aria-label="Open navigation menu"
                        aria-expanded={isMobileMenuOpen}
                        aria-controls="mobile-nav"
                        onClick={() => setIsMobileMenuOpen(true)}
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>

                    {/* Mobile Center Brand */}
                    <HLink
                        smooth
                        to="/#home"
                        className="mobile-nav-brand"
                        aria-label="IEDC MEC Home"
                    >
                        IEDC MEC
                    </HLink>

                    {/* Mobile Right Blog Button */}
                    <a
                        href={blogLink}
                        className="nav-blog mobile-header-blog"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        BLOG
                    </a>
                </nav>
            </header>

            {/* Mobile Sidebar Backdrop */}
            <div
                className={`mobile-nav-backdrop${isMobileMenuOpen ? " is-open" : ""}`}
                aria-hidden={!isMobileMenuOpen}
                onClick={closeMobileMenu}
            />

            {/* Mobile Sidebar */}
            <ul
                className={`mobile-sidenav${isMobileMenuOpen ? " is-open" : ""}`}
                id="mobile-nav"
                aria-hidden={!isMobileMenuOpen}
            >
                <li className="sidenav-close-item">
                    <button
                        type="button"
                        className="sidenav-close-btn"
                        aria-label="Close navigation menu"
                        onClick={closeMobileMenu}
                    >
                        <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>
                </li>

                {links.map((link) => (
                    <li
                        key={link.id}
                        className={isLinkActive(link.to) ? "is-active" : ""}
                        onClick={closeMobileMenu}
                    >
                        <HLink smooth to={link.to}>
                            {link.name}
                        </HLink>
                    </li>
                ))}

                {externalLinks.map((link) => (
                    <li key={link.id} onClick={closeMobileMenu}>
                        <a
                            href={link.to}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {link.name}
                        </a>
                    </li>
                ))}

                <li className="mobile-nav-blog-item" onClick={closeMobileMenu}>
                    <a
                        href={blogLink}
                        className="mobile-nav-blog"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        BLOG
                    </a>
                </li>
            </ul>
        </>
    );
};

export default Navbar;