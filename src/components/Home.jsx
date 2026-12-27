import React from "react";
import "materialize-css/dist/css/materialize.min.css";
import announcementsData from "../announcement_data.json";
import Announcements from "./Announcement/Announcements";
import PastEventsSection from "./Events/PastEventsSection";
import HeroRaysCanvas from "./HeroRaysCanvas";
import "../css/home.css";
const Home = () => {
    // useEffect(() => {
    //   fetch("https://raw.githubusercontent.com/IEDCMEC/data/master/data.json")
    //     .then((response) => response.json())
    //     .then(({ announcementsData }) => setAnnouncements(announcementsData));
    // }, []);

    return (
        <>
            <div className="hero-announcements-bg">
                <HeroRaysCanvas />
                <section className="hero-section" id="home" aria-labelledby="home-title">
                    <div className="hero-overlay" aria-hidden="true"></div>
                    <div className="hero-content">
                        <h1 className="hero-title" id="home-title">IEDC MEC</h1>
                        <p className="hero-subtitle">DEVELOP | NURTURE | SUSTAIN</p>
                        <div className="hero-socials" aria-label="Social media links">
                            <a
                                href="https://www.instagram.com/iedcmec/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                            >
                                <i className="fa fa-instagram" aria-hidden="true"></i>
                            </a>
                            <a
                                href="https://www.linkedin.com/company/iedcmec/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                            >
                                <i className="fa fa-linkedin" aria-hidden="true"></i>
                            </a>
                            <a
                                href="https://twitter.com/iedc_mec"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="X"
                            >
                                <span className="x-icon" aria-hidden="true">𝕏</span>
                            </a>
                        </div>
                    </div>
                </section>

                <section className="announcements-section" aria-labelledby="announcements-heading">
                    <div className="announcements-inner">
                        <h2 id="announcements-heading">Announcements</h2>
                        {announcementsData.length ? (
                            <div className="announcements-grid">
                                {announcementsData.map(({ title, id, link, summary }) => (
                                    <Announcements
                                        key={id}
                                        title={title}
                                        link={link}
                                        summary={summary}
                                        id={id}
                                    />
                                ))}
                            </div>
                        ) : (
                            <p className="announcements-empty" role="status">
                                There are no announcements right now. Please check back soon.
                            </p>
                        )}
                    </div>
                </section>
            </div>

            {/*.....................Events & Past Events Row .............*/}

            <PastEventsSection />
        </>
    );
};

export default Home;
