import React from 'react'
import '../../index.css'

function About() {
  return (
    <section className="about" id="about">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
            <div className="left-half">
                <p>I'm a passionate aspiring AI Developer and Data Scientist with a deep fascination for the
                    intersection of technology and human intelligence.
                    Currently pursuing my journey in the exciting world of artificial intelligence,
                    I'm dedicated to creating innovative solutions that can make a meaningful impact.</p>
                
                <div className="edu-container">
                    <div className="edu glass-card">
                    <h3>Bachelor of Engineering in AI & DS</h3>
                    <div className="institution">Dr. D.Y. Patil Institute of Technology, Pimpri, Pune.</div>
                </div>
                </div>    
                

            </div>
            <div className="right-half">
                <div className="skill-stat-box glass-card">
                    <div className="stat-number">5+</div>
                    <div className="stat-label">Projects Completed</div>
                </div>

                <div className="skill-stat-box glass-card">
                    <div className="stat-number">3+</div>
                    <div className="stat-label">Technologies Learned</div>
                </div>

                <div className="skill-stat-box glass-card">
                    <div className="stat-number">1+</div>
                    <div className="stat-label">Years of Learning</div>
                </div>

                <div className="skill-stat-box glass-card">
                    <div className="stat-number">∞</div>
                    <div className="stat-label">Passion for AI</div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default About