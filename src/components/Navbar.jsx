import React, { useEffect, useState, useRef } from "react";
import M from "materialize-css/dist/js/materialize.min.js";
import { useLocation } from "react-router-dom";
import { HashLink as HLink } from "react-router-hash-link";
import "../css/navbar.css"
import linkpic from "../Assets/link_icon.svg";
const SECTION_IDS = ["home", "events", "contact"];

const Navbar = () => {
    const sidenavRef = useRef();
    const [sidenavInstance, setSidenavInstance] = useState(null);
    const [activeSection, setActiveSection] = useState("home");
    const location = useLocation();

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
        return location.pathname === to;
    };

    useEffect(() => {
        setSidenavInstance(
            M.Sidenav.init(sidenavRef.current, {
                outDuration: 400,
            }),
        );
    }, []);

    const links = [
        { id: 1, Name: "Home", to: "/#home" },
        { id: 7, Name: "Events", to: "/#events" },
        { id: 2, Name: "Contact", to: "/#contact" },
        // { id: 4, Name: 'Case Study', to: '/case-study' },
        { id: 3, Name: "Team", to: "/team" },
        { id: 4, Name: "Catalyst", to: "/catalyst" },
        { id: 5, Name: "Pre-Incubation", to: "/preIncubation" },
        { id: 6, Name: "Leaderboard", to: "/leaderboard" }
    ];

    const handleSideNavClick = () => {
        sidenavInstance.close();
    };

    return (
        <div className="navbar">
            <div className="navbar-fixed  ">
                <nav className="nav-wrapper z-depth-0 accent-1 nav_img">
                    <div className="container" style={{ display: "flex" }}>
                        <a href="#" data-target="mobile-nav" className="sidenav-trigger">
                            <i className="material-icons" style={{ color: "#BF2200" }}>
                                menu
                            </i>
                        </a>
                        <div
                            className="hide-on-large-only black-text "
                            style={{
                                position: "relative",
                                left: -25,
                                fontSize: 20,
                                flexGrow: 1,
                                display: "flex",
                                justifyContent: "center",
                            }}
                        >
                            <span style={{ color: "#BF2200" }}>IEDC</span>MEC
                        </div>
                        <ul
                            className="hide-on-med-and-down"
                            style={{ display: "flex", flex: "1", justifyContent: "space-between" }}
                        >
                            {links.map((link) => (
                                <li key={link.id}>
                                    <HLink className="black-text " to={link.to}>
                                        {link.Name}
                                    </HLink>
                                </li>
                            ))}
                            <li key="projects">
                                <a
                                    href="https://github.com/IEDCMEC/projects/blob/main/README.md"
                                    className="black-text "
                                    target="_blank"
                                >
                                    Projects
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://collab.iedcmec.in/"
                                    className="black-text "
                                    target="_blank"
                                >
                                    IEDC Collab <img src={linkpic} alt="IEDC COLLAB" style={{ width: "16px", height: "16px" }} />
                                </a>
                            </li>
                            <li key="blog" >
                                <a id="red_blog"
                                    href="https://blog.iedcmec.in/"
                                    target="_blank" rel="noopener noreferrer"
                                >
                                    Blog
                                </a>
                            </li>
                        </ul>
                    </div>
                </nav>
            </div>

            <ul className="sidenav" id="mobile-nav" ref={sidenavRef} style={{ paddingTop: "140px" }}>
                <li className="sidenav-close-item">
                    <button
                        type="button"
                        className="sidenav-close-btn"
                        aria-label="Close navigation menu"
                        onClick={handleSideNavClick}
                    >
                        <i className="material-icons" aria-hidden="true">
                            close
                        </i>
                    </button>
                </li>
                {links.map((link) => (
                    <li
                        key={link.id}
                        className={isLinkActive(link.to) ? "is-active" : ""}
                        onClick={handleSideNavClick}
                    >
                        <HLink className="white-text" style={{ textAlign: "left" }} to={link.to}>
                            {link.Name}
                        </HLink>
                    </li>
                ))}
                <li key="projects" onClick={handleSideNavClick}>
                    <a
                        href="https://github.com/IEDCMEC/projects/blob/main/README.md"
                        className="white-text"
                        target="_blank"
                        style={{ textAlign: "left" }}
                    >
                        Projects
                    </a>
                </li>
                <li>
                    <a
                        href="https://collab.iedcmec.in/"
                        className="white-text"
                        target="_blank"
                        style={{ textAlign: "left" }}
                    >
                        IEDC Collab <img src={linkpic} alt="IEDC COLLAB" style={{ width: "15px", height: "15px" }} />
                    </a>
                </li>
            </ul>
            <a key="blog" id="mob_blog"
                href="https://blog.iedcmec.in/"
                style={{ textAlign: "center" }}
                target="_blank" rel="noopener noreferrer"
            >
                Blog
            </a>


        </div>
    );
};

export default Navbar;
