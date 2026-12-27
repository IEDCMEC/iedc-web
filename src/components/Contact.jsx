import React from "react";
import { FiArrowUpRight, FiInstagram, FiLinkedin, FiTwitter } from "react-icons/fi";
import "../css/contact.css";

const email = "iedc@mec.ac.in";
const products = [
    ["EventSync", "https://github.com/IEDCMEC/techno-event-management"],
    ["IEDC Collab", "https://collab.iedcmec.in/"],
    ["IEDC Blog", "https://blog.iedcmec.in/"],
];
const socials = [
    ["Twitter", "https://twitter.com/iedc_mec", FiTwitter],
    ["LinkedIn", "https://www.linkedin.com/company/iedcmec/", FiLinkedin],
    ["Instagram", "https://www.instagram.com/iedcmec/", FiInstagram],
];

function composeEmail(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = [data.get("message"), "", data.get("name"), data.get("email")].join("\r\n");
    window.location.href = `mailto:${email}?subject=IEDC%20MEC%20enquiry&body=${encodeURIComponent(body)}`;
}

export default function Contact() {
    return (
        <footer id="contact" className="contact-section">
            <div className="contact-grid">
                <div>
                    <h2>Contact Us</h2>
                    <a href={`mailto:${email}`}>{email} <FiArrowUpRight aria-hidden /></a>
                    <div className="contact-links">
                        <div>
                            <h3>Our Products</h3>
                            {products.map(([name, url]) => (
                                <a key={name} href={url} target="_blank" rel="noopener noreferrer">
                                    {name} <FiArrowUpRight aria-hidden />
                                </a>
                            ))}
                        </div>
                        <div>
                            <h3>Follow Us</h3>
                            {socials.map(([name, url, Icon]) => (
                                <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name}>
                                    <Icon aria-hidden />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
                <form onSubmit={composeEmail}>
                    <label>Name<input required name="name" autoComplete="name" placeholder="Your name" /></label>
                    <label>Email<input required type="email" name="email" autoComplete="email" placeholder="you@example.com" /></label>
                    <label>Message<textarea required name="message" placeholder="How can we help?" /></label>
                    <button type="submit">Open email draft <FiArrowUpRight aria-hidden /></button>
                </form>
            </div>
            <small>© {new Date().getFullYear()} IEDC MEC</small>
        </footer>
    );
}
