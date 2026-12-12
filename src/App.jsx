import { useState } from 'react';
import './App.css';

function App() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'Web Apps', 'AI/ML', 'UI Design'];

  const projects = [
    {
      title: 'NEXUS AI',
      category: 'AI/ML',
      description:
        'An AI-powered career intelligence platform designed to help students analyse resumes, identify skills and explore career opportunities.',
      technologies: ['React', 'Python', 'FastAPI', 'MongoDB'],
     github: 'https://github.com/rameshshahana5-collab/NEXUS-AI',
     demo: '#',
    },
  ];

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter(
          (project) => project.category === activeFilter
        );

  return (
    <div className="portfolio">

      {/* NAVIGATION */}
      <nav className="navbar">
        <div className="logo">Shahana.</div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#achievements">Achievements</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Connect
        </a>
      </nav>

      {/* HOME */}
      <section className="hero" id="home">

        <div className="hero-content">

          <div className="availability">
            <span className="status-dot"></span>
            Open to Internship Opportunities
          </div>

          <p className="intro">HELLO, I'M</p>

          <h1>
            Shahana
          </h1>

          <h2>
            CSE Student | AI & Machine Learning
          </h2>

          <p className="hero-description">
            I'm a beginner developer with a strong interest
            in Artificial Intelligence and Machine Learning.
            I enjoy learning new technologies, exploring ideas
            and developing my technical skills through
            practical projects.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore My Work →
            </a>

            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>
          </div>

         <div className="social-links">
  <a
    href="https://github.com/rameshshahana5-collab"
    target="_blank"
    rel="noreferrer"
  >
    GitHub ↗
  </a>

  <a
  href="https://www.linkedin.com/in/shahana-ramesh-76b9b2387"
  target="_blank"
  rel="noreferrer"
>
  LinkedIn
</a>
</div>

        </div>

        <div className="hero-visual">

          <div className="profile-circle">
            <span>S</span>
          </div>

          <div className="floating-card">
            ✦ Artificial Intelligence
          </div>

        </div>

      </section>

      {/* ABOUT */}
      <section id="about" className="about-section">

        <p className="section-label">GET TO KNOW ME</p>

        <h1>
          About <span>Me</span>
        </h1>

        <p className="about-description">
          I'm a Computer Science and Engineering student
          specializing in Artificial Intelligence and
          Machine Learning.

          I'm currently strengthening my programming
          fundamentals and exploring technologies related
          to AI and software development.

          I'm a beginner, but I'm curious, adaptable and
          eager to learn through real-world experiences.
        </p>

        <div className="education-card">

          <h2>🎓 Education</h2>

          <h3>
            B.Tech – Computer Science and Engineering
          </h3>

          <p>
            Specialization: Artificial Intelligence & Machine Learning
          </p>

          <p>
            Kalasalingam Academy of Research and Education
          </p>

          <p>CGPA: 7.29</p>

        </div>

      </section>

      {/* SKILLS */}
      <section id="skills" className="skills-section">

        <p className="section-label">MY LEARNING JOURNEY</p>

        <h1>
          Technical <span>Skills</span>
        </h1>

        <p className="section-description">
          Skills I'm developing through learning and practice.
        </p>

        <div className="skills-container">

          <div className="skill-card">
            <h2>Programming</h2>
            <p>Python – Basic syntax</p>
            <p>Java – Learning</p>
            <p>C – Learning</p>
          </div>

          <div className="skill-card">
            <h2>Web Development</h2>
            <p>HTML</p>
            <p>CSS</p>
            <p>JavaScript – Learning</p>
          </div>

          <div className="skill-card">
            <h2>AI & Machine Learning</h2>
            <p>AI Fundamentals</p>
            <p>Machine Learning – Exploring</p>
          </div>

          <div className="skill-card">
            <h2>Tools & Databases</h2>
            <p>Git & GitHub</p>
            <p>VS Code</p>
            <p>SQL – Yet to learn</p>
          </div>

        </div>

      </section>

      {/* PROJECTS */}
      <section id="projects" className="projects-section">

        <p className="section-label">MY WORK</p>

        <h1>
          Featured <span>Project</span>
        </h1>

        <p className="section-description">
          A practical project from my learning journey.
        </p>

        <div className="project-filters">

          {filters.map((filter) => (
            <button
              key={filter}
              className={
                activeFilter === filter ? 'filter active' : 'filter'
              }
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}

        </div>

        <div className="projects-container">

          {filteredProjects.map((project) => (
            <div className="project-card" key={project.title}>

              <div className="project-icon">
                ✦
              </div>

              <p className="project-category">
                {project.category}
              </p>

              <h2>{project.title}</h2>

              <p>{project.description}</p>

              <div className="tech-tags">
                {project.technologies.map((technology) => (
                  <span key={technology}>
                    {technology}
                  </span>
                ))}
              </div>

              <div className="project-buttons">
                <a href={project.github}>
                  Source Code ↗
                </a>

                <a href={project.demo}>
                  Live Demo ↗
                </a>
              </div>

            </div>
          ))}

          {filteredProjects.length === 0 && (
            <p className="empty-projects">
              More projects will be added as I continue learning.
            </p>
          )}

        </div>

      </section>

      {/* ACHIEVEMENTS */}
      <section id="achievements" className="achievements-section">

        <p className="section-label">MY MILESTONES</p>

        <h1>
          Achievements & <span>Certifications</span>
        </h1>

        <div className="achievement-container">

          <div className="achievement-card">
            <h2>IBM SkillsBuild</h2>
            <p>
              Professional learning and certification achievements.
            </p>
          </div>

          <div className="achievement-card">
            <h2>NPTEL</h2>
            <p>
              Academic and technical learning certifications.
            </p>
          </div>

          <div className="achievement-card">
            <h2>Event Participation</h2>
            <p>
              Participated in college events and activities.
              Individual event details will be added.
            </p>
          </div>

        </div>

      </section>

      {/* CONTACT */}
      <section id="contact" className="contact-section">

        <p className="section-label">GET IN TOUCH</p>

        <h1>
          Let's <span>Connect</span>
        </h1>

        <p>
          I'm always interested in learning, collaborating
          and exploring new opportunities.
        </p>

        <a
          href="mailto:your-email@example.com"
          className="primary-btn"
        >
          Contact Me →
        </a>

      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2026 Shahana. All rights reserved.</p>
        <p>Designed with curiosity and a passion for learning.</p>
      </footer>

    </div>
  );
}

export default App;