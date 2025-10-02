import React from 'react';
import './Hero.css';

function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="container">
        <h1>KONA SIVA NAGA MALLESWARA RAO</h1>
        <p className="subtitle">Computer Science Student | Data Analyst | Software Developer</p>
        <p className="intro">
          Analytical and detail-oriented Computer Science student with strong proficiency in Python, SQL, and data analysis.
          Experienced in developing dashboards, writing optimized queries, and delivering data-driven insights during internships
          in financial and software development domains.
        </p>
        <a href="#about" className="cta-button">Learn More</a>
      </div>
    </section>
  );
}

export default Hero;
