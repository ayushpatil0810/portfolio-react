import React from 'react'
import '../../index.css'
import { certifications } from './certificationsData'


function Card({icon, title, provider, date, description, skills, url}) {
    return (
        <div className="certification-card glass-card">
            <div className="certification-icon">
                <i className={icon}></i>
            </div>
            <div className="certification-content">
                <h3 className="certification-title">{title}</h3>
                <div className="certification-provider">{provider}</div>
                <div className="certification-date">{date}</div>
                <p className="certification-description">
                    {description}
                </p>
                <div className="certification-skills">
                    {skills.map((skill, index) => (
                        <span key={index} className="skill-tag glass-card">{skill}</span>
                    ))}
                </div>
            </div>
            <div className="certification-actions">
                <a href={url} target="_blank" className="cert-btn">
                    <i className="fa-solid fa-external-link"></i>
                    View Certificate
                </a>
            </div>
        </div>
  )
}


function Certifications() {
  return (
    <section className="certifications" id="certifications">
        <h2 className="section-title">Certifications</h2>
        <div className="certifications-container">
            {certifications.map((certification, index) => (
                <Card
                    key={index}
                    icon={certification.icon}
                    title={certification.title}
                    provider={certification.provider}
                    date={certification.date}
                    description={certification.description}
                    skills={certification.skills}
                    url={certification.url}
                />
            ))}
        </div>
    </section>
            
  )
}

export default Certifications