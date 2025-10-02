import React from 'react';
import './Experience.css';

function Experience() {
  return (
    <section id="experience" className="experience">
      <div className="container">
        <h2>Experience</h2>
        <div className="experience-item">
          <h3>Associate Software Development Engineer & Former Intern</h3>
          <p>Chainscore Labs, Pune, Maharashtra</p>
          <p>Dec 2024 – Present</p>
          <ul>
            <li>Developed Ring Verifiable Random Function (VRF) using the Bandersnatch elliptic curve, achieving 96% performance improvement by reducing signature generation and verification time from 2 minutes to 5 seconds.</li>
            <li>Contributed to a successful Polkadot grant proposal ($30,000) through cryptographic research, performance optimization, and implementation of VRF-AD across twisted Edwards curves, leading to the development of a new Python library, DotRing.</li>
            <li>Developed Python-based modules for high-performance cryptographic computations, optimizing data processing workflows for efficiency and scalability.</li>
            <li>Technologies/Skills Used: Python, Cryptography</li>
          </ul>
        </div>
        <div className="experience-item">
          <h3>Data Science and AI-ML Intern</h3>
          <p>Tonik Financial India Private Limited, Chennai, Tamil Nadu</p>
          <p>May 2024 – July 2024</p>
          <ul>
            <li>Created interactive dashboards in Power BI to visualize and analyze large datasets, enhancing data-driven decision-making processes.</li>
            <li>Applied data science concepts to analyze a retail dataset, identifying default users, developed and optimized DBSQL queries.</li>
            <li>Worked on Noise Reduction using Wave-U-Net Model for developing IVR.</li>
            <li>Technologies/Skills Used: Python, SQL, PowerBI</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Experience;
