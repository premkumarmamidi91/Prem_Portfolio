import React from "react";
import "./App.css";
import profilePic from "./premDP.jpeg";

const App: React.FC = () => {
  return (
    <div className="App">

      {/* HERO SECTION */}
      <section className="hero">
        <img src={profilePic} alt="Prem Kumar Mamidi" className="profile-pic" />
        <h1>Prem Kumar Mamidi</h1>
        <h3>Full Stack Developer (React | Node | TypeScript)</h3>
        <p className="contact">
          📧 <a href="mailto:premkumar.mamidi@gmail.com">premkumar.mamidi@gmail.com</a>
          &nbsp; | 📱 +91-8341100680
          &nbsp; | 🌍 Hyderabad
          &nbsp; | 🔗 <a href="https://www.linkedin.com/in/mamidipremkumar" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </p>
      </section>

      {/* ABOUT */}
      <section className="card-section">
        <h2>Professional Summary</h2>
        <p>
          Full-Stack Software Developer with 3 years of experience building scalable
          government-level applications using React.js, Node.js, and SQL.
          Passionate about performance optimization, API design, and delivering
          impactful digital solutions for millions of users.
        </p>
      </section>

      {/* SKILLS */}
      <section className="card-section">
        <h2>Core Skills</h2>

        <div className="skills-container">
          {[
            "React.js",
            "AngularJS",
            "TypeScript",
            "JavaScript (ES6+)",
            "HTML5",
            "CSS3",
            "Bootstrap",
            "Node.js",
            "Express.js",
            "SQL",
            "Oracle",
            "MongoDB",
            "REST APIs",
            "Git",
            "System Integration",
          ].map((skill, index) => (
            <span key={index} className="skill-badge">
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="card-section">
        <h2>Experience</h2>

        <div className="job-card">
          <h3>Software Engineer</h3>
          <h4>Critical River Technologies Pvt. Ltd | 2023 – 2025</h4>
          <ul>
            <li>Built optimized React front-end platforms (CARD, PDE, Pedalandariki Illu).</li>
            <li>Developed secure REST APIs using Node.js.</li>
            <li>Integrated scalable backend systems improving performance.</li>
            <li>Delivered Agile-based projects on time.</li>
          </ul>
        </div>

        <div className="job-card">
          <h3>Technical Personnel Grade-1</h3>
          <h4>INCOIS | 2022</h4>
          <ul>
            <li>Monitored seismic activity & issued tsunami alerts.</li>
            <li>Generated oceanographic & fishing zone data reports.</li>
            <li>Ensured high-accuracy real-time data processing.</li>
          </ul>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="card-section">
        <h2>Education</h2>
        <ul>
          <li>B.Tech – ECE (2015)</li>
          <li>Diploma – ECE (2010)</li>
        </ul>
      </section>

      <footer>
        © {new Date().getFullYear()} Prem Kumar Mamidi | Built with React & TypeScript
      </footer>

    </div>
  );
};

export default App;
