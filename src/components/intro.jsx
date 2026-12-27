import React from "react";
import Wave from "react-wavify";
import "../css/intro.css";

const steps = [
    { title: "IDEATE", text: "Bring your ideas and projects to IEDC." },
    { title: "BUILD", text: "Ideation, prototyping and technical assistance." },
    { title: "GET SUPPORT", text: "Financial assistance and industry mentorship." },
    { title: "SCALE", text: "Grow into a sustainable startup venture." },
];

// Pops in the first time it scrolls into view
const TimelineStep = ({ title, text }) => {
    const ref = React.useRef(null);
    const [visible, setVisible] = React.useState(false);

    React.useEffect(() => {
        if (!("IntersectionObserver" in window)) {
            setVisible(true);
            return undefined;
        }
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.4, rootMargin: "0px 0px -10% 0px" }
        );
        observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <li ref={ref} className={visible ? "sc-visible" : ""}>
            <div className="sc-card sc-timeline-card">
                <h4>{title}</h4>
                <p>{text}</p>
            </div>
        </li>
    );
};

const Intro = ({ children }) => {
    return (
        <div style={{ marginTop: "0" }}>
            <div className="sc-flow">
                <div className="about-culture-bg">
                    {children}
                    <section
                        className="sc-section sc-culture"
                        id="startup_culture"
                        aria-labelledby="startup-culture-heading"
                    >
                        <div className="sc-wrap">
                            <h3 id="startup-culture-heading">The Startup Culture</h3>
                            <div className="sc-card sc-card-wide">
                                <p>
                                    MEC has a wide network of students passionate about technology and
                                    learning. We nurture a system of guidance and support for those
                                    intending to bring their ideas into fruition.
                                </p>
                            </div>
                            <div className="sc-grid">
                                <div className="sc-card">
                                    <p>
                                        We consistently host technically stimulating workshops, talk
                                        sessions by accomplished entrepreneurs, design thinking workshops
                                        and exposure to business case studies, to hone the skill sets of
                                        our students, as we are committed to the utopian dream of seeing
                                        each MECian live up to his/her true capabilities.
                                    </p>
                                    <p>
                                        We promote our startup culture by giving counsel and direction
                                        along with technical support, and provide platforms to develop
                                        their entrepreneurial skills.
                                    </p>
                                </div>
                                <div className="sc-card">
                                    <p>
                                        Through its flagship annual symposium, ‘Technopreneur’, we have
                                        managed to scale our activities to a national level, having
                                        attracted the best minds in India over the years: Dr. K.
                                        Radhakrishnan, former ISRO chairman, and Mr. Kris Gopalakrishnan,
                                        co-founder of Infosys, to name a few from an elite legacy.
                                    </p>
                                    <p>
                                        Technopreneur has been a flagship event for MEC over the years and
                                        has lived up to the hype whenever it was organized, garnering
                                        national attention. This year will be the 12th edition of
                                        Technopreneur.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>

                <section
                    className="sc-section sc-support"
                    id="support"
                    aria-labelledby="support-heading"
                >
                    <div className="sc-wrap">
                        <h3 id="support-heading">We Are There For You</h3>
                        <p className="sc-lead">
                            Have an idea? Don't know how to implement it? We'll help you bring it to
                            life. If you have a project or an idea in mind, we will provide you with the
                            tools required to make it into a reality.
                        </p>
                        <ol className="sc-timeline">
                            {steps.map((step) => (
                                <TimelineStep key={step.title} title={step.title} text={step.text} />
                            ))}
                        </ol>
                    </div>
                </section>
            </div>

            <div style={{ backgroundColor: "#000000" }}>
                <Wave
                    fill="#0E0B6C"
                    paused={false}
                    options={{ height: 50, amplitude: 60, speed: 0.3, points: 5 }}
                />
            </div>

            <section
                style={{
                    background: "linear-gradient(180deg, #0E0B6C 0%, #000000 100%)",
                    marginTop: -7,
                }}
            >
                <div style={{ textAlign: "center", paddingBottom: "50px" }}>
                    <div>
                        <div className="col s12 m5" style={{ color: "white", paddingTop: "10vh" }}>
                            <h3 style={{ fontFamily: '"Urbanist", sans-serif' }}>Incubation</h3>
                        </div>

                        <div className="container" style={{ marginTop: "50px" }}>
                            <div className="row">
                                <div className="col s12 m5" style={{ color: "white" }}>
                                    <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="https://www.freepik.com/free-photos-vectors/business"
                                    >
                                        <img
                                            src={require("../Assets/home/projects_image_iedc.png")}
                                            alt="about"
                                            className="responsive-img"
                                            id="about_img"
                                            style={{ pointerEvents: "none" }}
                                        />
                                    </a>
                                </div>
                                <div className="col s12 m6 offset-m1">
                                    <p
                                        style={{
                                            color: "white",
                                            textAlign: "left",
                                            fontFamily: '"Inter", sans-serif',
                                        }}
                                    >
                                        Having an exciting idea in your mind and not having the
                                        means to fulfill it can be frustrating. Well, good news!
                                        Here’s a platform where you can work in collaboration with
                                        others on projects and turn your ideas into working
                                        prototypes.
                                        <br />
                                        <br />
                                        Bring us your ideas, and we'll help you unlock its true
                                        potential.
                                    </p>
                                    <br />
                                    <a
                                        href="https://github.com/IEDCMEC/projects/blob/main/README.md"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn waves-effect incubation-read-more"
                                        style={{
                                            color: "white",
                                            backgroundColor: "#AA0691",
                                            fontWeight: "500",
                                        }}
                                    >
                                        <i className="material-icons right">arrow_forward</i>
                                        Read More
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Intro;
