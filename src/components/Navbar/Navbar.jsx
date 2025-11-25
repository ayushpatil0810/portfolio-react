import React, { useState } from 'react'
import '../../index.css'
import { NavLink } from 'react-router'

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="nav-bar">
        <ul className={`glass-card nav-menu ${isMenuOpen ? 'show' : ''}`} id="nav-menu">
            <li><NavLink to="/" onClick={closeMenu}>Home</NavLink></li>
            <li><NavLink to="about" onClick={closeMenu}>About</NavLink></li>
            <li><NavLink to="skills" onClick={closeMenu}>Skills</NavLink></li>
            <li><NavLink to="projects" onClick={closeMenu}>Projects</NavLink></li>
            <li><NavLink to="certifications" onClick={closeMenu}>Certifications</NavLink></li>
            <li><NavLink to="contact" onClick={closeMenu}>Contact</NavLink></li>
        </ul>

        <ul className="glass-card social-nav">
            <li><a href="https://github.com/ayushpatil0810" target="_blank" rel="noreferrer"><i className="fa-brands fa-github"></i></a></li>
            <li><a href="https://linkedin.com/in/ayushpatil0810" target="_blank" rel="noreferrer"><i className="fa-brands fa-linkedin"></i></a></li>
            <li><a href="https://twitter.com/ayushpatil0810" target="_blank" rel="noreferrer"><i className="fa-brands fa-x-twitter"></i></a></li>
            <li><a href="https://instagram.com/ayushpatil0810" target="_blank" rel="noreferrer"><i className="fa-brands fa-instagram"></i></a></li>
        </ul>
        <button 
            className={`glass-card hamburger-menu ${isMenuOpen ? 'active' : ''}`} 
            id="hamburger-menu"
            onClick={toggleMenu}
            aria-label="Toggle menu"
        >
            <span></span>
            <span></span>
            <span></span>
        </button>
        <button className="cv-btn">Download CV <i className="fa-solid fa-chevron-down"></i></button>
    </nav>
  )
}

export default Navbar