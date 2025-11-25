import React from 'react'
import '../../index.css'
import { projects } from './projectsData'

function Projects() {
  return (
    <section className="projects" id="projects">
        <h3 className="section-title">Projects</h3>
        <div className="projects-content">
            {projects.map((project, index) => (
                <div className="project-card glass-card" key={index}>
                    <img src={project.image} alt={project.alt} />
                    <div className="project-name">{project.name}</div>
                    <div className="project-description">{project.description}</div>
                    <div className="project-tech-stacks">
                        {project.techStacks.map((tech, techIndex) => (
                            <div className="project-tech glass-card" key={techIndex}>{tech}</div>
                        ))}
                    </div>
                    <div className="project-links">
                        <a href={project.liveUrl} target="_blank" rel="noreferrer" className="github-link">
                            <i className="fa-solid fa-arrow-up-right-from-square"></i>
                        </a>
                        <a href={project.githubUrl} target="_blank" rel="noreferrer">
                            <i className="fa-brands fa-github preview-link"></i>
                        </a>
                    </div>
                </div>
            ))}
        </div>
    </section>
  )
}

export default Projects