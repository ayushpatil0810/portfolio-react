import React from 'react'
import { NavLink } from 'react-router'
function Footer() {

    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();

    return (
        <footer className="footer glass-card">
            <div className="footer-content">
                <div className="footer-main">
                    <div className="footer-brand">
                        <h3 className="footer-title">Ayush Patil</h3>
                        <p className="footer-tagline">Aspiring AI Developer & Data Scientist</p>
                    </div>

                    <div className="footer-links">
                        <div className="footer-section">
                            <h4 className="footer-section-title">Quick Links</h4>
                            <ul className="footer-nav">
                                <li><NavLink to="/">Home</NavLink></li>
                                <li><NavLink to="about">About</NavLink></li>
                                <li><NavLink to="skills">Skills</NavLink></li>
                                <li><NavLink to="projects">Projects</NavLink></li>
                                <li><NavLink to="certifications">Certifications</NavLink></li>
                                <li><NavLink to="contact">Contact</NavLink></li>
                            </ul>
                        </div>

                        <div className="footer-section">
                            <h4 className="footer-section-title">More</h4>
                            <ul className="footer-nav">
                                <li><a href="#certifications">Certifications</a></li>
                                <li><a href="#contact">Contact</a></li>
                                <li><a href="#">Blog</a></li>
                                <li><a href="#">Resume</a></li>
                            </ul>
                        </div>

                        <div className="footer-section">
                            <h4 className="footer-section-title">Connect</h4>
                            <div className="footer-social">
                                <a href="https://github.com/ayushpatil0810" target="_blank" className="footer-social-link glass-card">
                                    <i className="fa-brands fa-github"></i>
                                </a>
                                <a href="https://linkedin.com/in/ayushpatil0810" target="_blank" className="footer-social-link glass-card">
                                    <i className="fa-brands fa-linkedin"></i>
                                </a>
                                <a href="https://x.com/ayushpatil0810" target="_blank" className="footer-social-link glass-card">
                                    <i className="fa-brands fa-x-twitter"></i>
                                </a>
                                <a href="https://instagram.com/ayushpatil0810" target="_blank" className="footer-social-link glass-card">
                                    <i className="fa-brands fa-instagram"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <div className="footer-divider"></div>
                    <div className="footer-bottom-content">
                        <p className="footer-copyright">
                            © {currentYear} Ayush Patil. All rights reserved.
                        </p>
                        <p className="footer-note">
                            Built with ❤️ using React.JS
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer