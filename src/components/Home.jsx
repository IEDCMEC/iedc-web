import React from "react"; import "materialize-css/dist/css/materialize.min.css"; import announcementsData from "../announcement_data.json"; import Announcements from "./Announcement/Announcements"; import "../css/home.css";

const Home = () => { return ( <> <section className="hero-section" id="home">

            <div className="hero-overlay"></div>

            <div className="hero-content">

                <h1 className="hero-title">
                    IEDC MEC
                </h1>

                <p className="hero-subtitle">
                    DEVELOP | NURTURE | SUSTAIN
                </p>

                <div className="hero-socials">

                    <a
                        href="https://www.instagram.com/iedcmec/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram"
                    >
                        <i className="fa fa-instagram"></i>
                    </a>

                    <a
                        href="https://www.linkedin.com/company/iedcmec/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                    >
                        <i className="fa fa-linkedin"></i>
                    </a>

                    <a
                        href="https://twitter.com/iedc_mec"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="X"
                    >
                        <i className="fa fa-twitter"></i>
                    </a>

                </div>

            </div>

        </section>

        {/* Announcements */}

        <section className="announcements-section">

            <h3>Announcements</h3>

            <div className="announcements">
                {announcementsData.map(
                    ({ title, id, link, summary }) => (
                        <Announcements
                            key={id}
                            title={title}
                            link={link}
                            summary={summary}
                            id={id}
                        />
                    )
                )}
            </div>

        </section>
    </>
);


};

export default Home;