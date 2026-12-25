import React from "react";
import aboutArtwork from "../Assets/home/about-figma-art.png";

const About = () => {
    return (
        <section className="about-section" id="about" aria-labelledby="about-heading">
            <div className="about-container">
                <div className="about-copy">
                    <h2 id="about-heading">
                        <span>About Us</span>
                    </h2>
                    <p>
                        Founded in January in the year 2009 as Entrepreneurship Cell, MEC and
                        revamped as IEDC MEC under the guidance of Kerala Startup Mission as a
                        Govt. of Kerala initiative in 2015, the Innovation and Entrepreneurship
                        Development Cell of Model Engineering college has constantly worked
                        towards helping the community find an intersection between technology
                        and entrepreneurship. We strongly believe that entrepreneurship is the
                        key to unlock the nation’s true potential and therefore strive to promote
                        the idea of job creation rather than job seeking. By consistently hosting
                        a large number of inspiring and innovative events and through our
                        flagship annual national level symposium- ‘Technopreneur’, IEDC MEC,
                        from its humble beginnings is now one of the best functioning IEDCs in
                        the state.
                    </p>
                    <p>
                        IEDC MEC currently acts as a pre-incubator which helps in providing
                        mentorship and support to the projects of our students and help to scale
                        them into potential startup realities. We are funded by the Kerala Startup
                        Mission (KSUM).
                    </p>
                </div>
                <div
                    className="about-visual"
                    role="img"
                    aria-label="Iridescent folded-glass artwork"
                >
                    <img src={aboutArtwork} alt="" />
                </div>
            </div>
        </section>
    );
};

export default About;
