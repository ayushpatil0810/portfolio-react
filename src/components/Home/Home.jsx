import React from 'react'
import '../../index.css'

function Home() {
  return (
    <section className="hero" id="home">
        <div className="hero-content">
            <div className="hero-text">
                <h1 className="hero-title" id="hero-title">
                    Hi, I'm Ayush Patil
                </h1>
                <h2 className="hero-subtitle">Aspiring AI Developer & Data Scientist | Web Developer</h2>
                <p className="hero-description">
                    I create beautiful, responsive websites and web applications using modern technologies.
                    Passionate about clean code and exceptional user experiences.
                </p>
                <div className="hero-buttons">
                    <button className="btn-primary">View My Work</button>
                    <button className="btn-secondary glass-card">Get In Touch</button>
                </div>
            </div>
            <div className="hero-image">
                <div className="profile-card glass-card">
                    <img src="./images/avatar.jpg" alt="Ayush Patil Picture" className="avatar" />
                </div>
                <div className="corner-item glass-card top-left"><i className="fa-solid fa-chart-line"></i></div>
                <div className="corner-item glass-card top-right"><i className="fa-brands fa-linux"></i></div>
                <div className="corner-item glass-card bottom-left"><i className="fa-solid fa-code"></i></div>
                <div className="corner-item glass-card bottom-right"><i className="fa-solid fa-code-branch"></i></div>
            </div>
        </div>
    </section>
  )
}

export default Home