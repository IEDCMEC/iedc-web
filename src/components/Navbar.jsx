import React from "react"; import { HashLink as HLink } from "react-router-hash-link"; import "../css/navbar.css";

const Navbar = () => {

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
            <div className="mobile-menu-toggle" aria-hidden="true">
                <span></span>
                <span></span>
                <span></span>
            </div>

        </nav>
    </header>
);


};

export default Navbar;