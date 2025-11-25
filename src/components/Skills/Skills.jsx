import React from 'react'
import '../../index.css'
import skillsData from './skillsData'

function Skills() {
    const categories = {
        coreTechnologies: 'Core Technologies',
        frameworksLibraries: 'Frameworks & Libraries',
        aiDataScience: 'AI & Data Science',
        toolsPlatforms: 'Tools & Platforms'
    };

    return (
        <section className="skills" id="skills">
            <h2 className="section-title">Skills</h2>
            <div className="skills-container">
                {Object.entries(skillsData).map(([key, skills]) => (
                    <div className="skill-category" key={key}>
                        <h3 className="category-title">{categories[key]}</h3>
                        <div className="skills-content">
                            {skills.map((skill, index) => (
                                <div className="skill-icons glass-card" key={index}>
                                    <i className={skill.icon}></i>
                                    <span>{skill.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Skills