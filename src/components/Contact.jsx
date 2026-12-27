import React from "react";
import { FiInstagram, FiMail, FiMessageCircle, FiUser } from "react-icons/fi";
import { FaLinkedinIn } from "react-icons/fa";
import "../css/contact.css";

const email = "iedc@mec.ac.in";
const products = [
    ["EventSync", "https://github.com/IEDCMEC/techno-event-management"],
    ["IEDC Collab", "https://collab.iedcmec.in/"],
    ["IEDC Blog", "https://blog.iedcmec.in/"],
];
const socials = [
    ["Instagram", "https://www.instagram.com/iedcmec/", FiInstagram],
    ["LinkedIn", "https://www.linkedin.com/company/iedcmec/", FaLinkedinIn],
    ["X", "https://x.com/iedc_mec", null],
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
            <h2>Contact Us</h2>
            <div className="contact-grid">
                <form onSubmit={composeEmail}>
                    <label>
                        Name:
                        <FiUser aria-hidden />
                        <input required name="name" autoComplete="name" placeholder="Enter your name" />
                    </label>
                    <label>
                        Email:
                        <FiMail aria-hidden />
                        <input required type="email" name="email" autoComplete="email" placeholder="Enter your email" />
                    </label>
                    <label>
                        Message:
                        <FiMessageCircle aria-hidden />
                        <textarea required name="message" placeholder="Enter your message" />
                    </label>
                    <button type="submit" title="Opens your email app" aria-label="Submit — open email draft">Submit</button>
                    <a href={`mailto:${email}`}>Email: {email}</a>
                </form>
                <div className="contact-links">
                    <h3>Our Products</h3>
                    {products.map(([name, url]) => (
                        <a key={name} href={url} target="_blank" rel="noopener noreferrer">{name}</a>
                    ))}
                    <h3>Follow Us</h3>
                    <div className="contact-socials">
                        {socials.map(([name, url, Icon]) => (
                            <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name}>
                                {Icon ? <Icon aria-hidden /> : <span aria-hidden="true">𝕏</span>}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
            <p className="contact-copyright">
                Copyright &copy; {new Date().getFullYear()} IEDC MEC
            </p>
        </footer>
    );
}
