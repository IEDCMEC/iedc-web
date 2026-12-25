import React, { useState, useEffect } from "react";
import IEDC from "../Assets/logo.png";
import "materialize-css/dist/css/materialize.min.css";
import HeaderImage from "../Assets/svgs/Frame1.png";
import announcementsData from "../announcement_data.json";
import Announcements from "./Announcement/Announcements";
import PastEventsSection from "./Events/PastEventsSection";
const Home = () => {
    // useEffect(() => {
    //   fetch("https://raw.githubusercontent.com/IEDCMEC/data/master/data.json")
    //     .then((response) => response.json())
    //     .then(({ announcementsData }) => setAnnouncements(announcementsData));
    // }, []);

    return (
        <>
            <div className="container center" id="home">
                <div className="row">
                    <div
                        className="col s12 m6 mr2"
                        style={{
                            height: "60vh",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                        }}
                    >
                        <img
                            src={IEDC}
                            className="iedc_img"
                            style={{ pointerEvents: "none" }}
                            alt="logo"
                        />
                        <div
                            className="row"
                            style={{
                                display: "flex",
                                justifyContent: "space-evenly",
                                marginTop: "20px",
                            }}
                        >
                            <a href="https://www.instagram.com/iedcmec/" className="icon-link" aria-label="Read more about IEDC instagram">
                                <i className="fa fa-instagram" aria-hidden="true"></i>
                            </a>
                            <a href="https://www.linkedin.com/company/iedcmec/" className="icon-link" aria-label="Read more about IEDC Linkedin">
                                <i className="fa fa-linkedin" aria-hidden="true"></i>
                            </a>
                            <a href="https://twitter.com/iedc_mec" className="icon-link" aria-label="Read more about IEDC Twitter">
                                <i className="fa fa-twitter" aria-hidden="true"></i>
                            </a>
                        </div>
                    </div>
                    <div className="col s12 m5 offset-m1">
                        <img
                            className="responsive-img illustration"
                            style={{ pointerEvents: "none" }}
                            src={HeaderImage}
                            alt="headerImage"
                        />
                    </div>
                </div>
            </div>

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

            <div className="container center">
                <EventsShowcase />
            </div>

            {/*.....................Events & Past Events Row .............*/}

            <PastEventsSection />
        </div>
    );
};

export default Home;
