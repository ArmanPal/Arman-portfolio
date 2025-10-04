// src/components/Portfolio.jsx
import React from "react";
import "./Portfolio.css";
import usePortfolioEffects from "../hooks/usePortfolioEffects";
import { FiMail, FiPhone } from "react-icons/fi";
import { SiGithub, SiLinkedin } from "react-icons/si";

export default function Portfolio() {
  usePortfolioEffects();

  return (
    <div className="portfolio">
      {/* Hero / Intro */}
      <section className="hero section">
        <div className="hero-content reveal">
          <h1 className="hero-title">
            Hi, I'm <span className="accent">Arman Pal</span>
          </h1>
          <p className="hero-subtitle">
            Frontend Developer | Data Analyst | Problem Solver
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn">View Projects</a>
            <a href="#contact" className="btn outline">Contact Me</a>
          </div>
          <div className="hero-social">
            <a href="https://github.com/armanpal181" target="_blank" rel="noreferrer"><SiGithub /></a>
            <a href="https://www.linkedin.com/in/armanpal181" target="_blank" rel="noreferrer"><SiLinkedin /></a>
            <a href="mailto:armanpal181@gmail.com"><FiMail /></a>
            <a href="tel:+919956107697"><FiPhone /></a>
          </div>
        </div>
      </section>

      {/* About / Career Objective */}
      <section className="section reveal" id="about">
        <h2>About Me</h2>
        <p>
          I am a passionate <b>Frontend Developer</b> and <b>Data Enthusiast</b> with experience in building responsive web apps
          and interactive dashboards. I enjoy solving problems with <b>React, Node.js, MongoDB, and Python</b>, and creating
          data-driven solutions that make an impact.
        </p>
      </section>

      {/* Education */}
      <section className="section reveal" id="education">
        <h2>Education</h2>
        <ul className="info-list">
          <li><b>B.Tech (CSE)</b>, IET Lucknow — <span className="accent">8.27 CGPA</span> (2023–Present)</li>
          <li><b>Diploma (Electrical Engg.)</b>, Govt Polytechnic Fatehpur — <span className="accent">71.2%</span> (2021–2023)</li>
          <li><b>Senior Secondary</b>, CBSE — <span className="accent">91%</span> (2021)</li>
        </ul>
      </section>

      {/* Technical Skills */}
      <section className="section reveal" id="skills">
        <h2>Technical Skills</h2>
        <div className="skills-grid">
          <div><b>Frontend:</b> HTML, CSS, JavaScript, React</div>
          <div><b>Backend:</b> Node.js, Express.js</div>
          <div><b>Database:</b> MongoDB, SQL</div>
          <div><b>Data Tools:</b> Python (Pandas, NumPy, Matplotlib), Power BI, Excel</div>
          <div><b>Version Control:</b> Git, GitHub</div>
          <div><b>Soft Skills:</b> Communication, Teamwork, Problem Solving</div>
        </div>
      </section>

      {/* Projects */}
      <section className="section reveal" id="projects">
        <h2>Projects</h2>
        <div className="projects-grid">
          <div className="project-card">
            <h3>Vendor Performance Analytics</h3>
            <p>Analyzed vendor performance using SQL & Python, created interactive Power BI dashboards to improve decision-making.</p>
          </div>
          <div className="project-card">
            <h3>Bank Nova</h3>
            <p>Responsive online banking app with React, secure login, JWT authentication, and real-time transaction tracking.</p>
          </div>
          <div className="project-card">
            <h3>ZEE Health</h3>
            <p>Medical consultation platform with online video appointments, digital payments, and patient record management.</p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="section reveal" id="contact">
        <h2>Contact Me</h2>
        <p>Let's connect! Open to collaborations, internships, and job opportunities.</p>
        <div className="contact-buttons">
          <a href="mailto:armanpal181@gmail.com" className="btn">Email Me</a>
          <a href="tel:+919956107697" className="btn outline">Call</a>
          <a href="https://github.com/armanpal181" target="_blank" rel="noreferrer" className="btn outline">GitHub</a>
          <a href="https://www.linkedin.com/in/armanpal181" target="_blank" rel="noreferrer" className="btn outline">LinkedIn</a>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        © 2025 — Designed & Built by <span className="accent">Arman Pal</span>
      </footer>
    </div>
  );
}
