import React from 'react';
import './Skills.css';

function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2>Skills</h2>
        <div className="skills-grid">
          <div className="skill-category">
            <h3>Programming Languages</h3>
            <ul>
              <li>Python</li>
              <li>SQL</li>
            </ul>
          </div>
          <div className="skill-category">
            <h3>Data & Analytics Tools</h3>
            <ul>
              <li>Power BI</li>
              <li>Pandas</li>
              <li>NumPy</li>
            </ul>
          </div>
          <div className="skill-category">
            <h3>Web Development</h3>
            <ul>
              <li>HTML</li>
              <li>CSS</li>
              <li>JavaScript</li>
              <li>jQuery</li>
            </ul>
          </div>
          <div className="skill-category">
            <h3>Concepts</h3>
            <ul>
              <li>Data Structures & Algorithms</li>
              <li>DBMS</li>
              <li>Operating Systems</li>
              <li>Computer Networks</li>
            </ul>
          </div>
          <div className="skill-category">
            <h3>Tools & Platforms</h3>
            <ul>
              <li>Git</li>
              <li>GitHub</li>
              <li>AWS (Beginner)</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
