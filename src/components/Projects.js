import React from 'react';
import './Projects.css';

function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2>Projects</h2>
        <div className="project-item">
          <h3>DotRing – Python Library for Verifiable Random Functions (VRFs)</h3>
          <p>Python, Cryptography, Research</p>
          <p>January 2024</p>
          <ul>
            <li>Designed and developed DotRing, a modular and extensible Python library supporting Ring VRF, IETF VRF, and Pedersen VRF as part of the JAM Project at Chainscore Labs.</li>
            <li>Implemented core cryptographic algorithms and secure randomness techniques using elliptic curve cryptography.</li>
            <li>Published a Research paper for this project.</li>
          </ul>
        </div>
        <div className="project-item">
          <h3>AI Virtual Mouse</h3>
          <p>Python, PyCharm</p>
          <p>September 2023</p>
          <ul>
            <li>Led a team in developing an AI-powered virtual mouse using OpenCV for hand gesture detection, MediaPipe for gesture recognition, and AutoPy for enabling mouse events.</li>
            <li>Demonstrated proficiency in Python programming, computer vision, and machine learning to create a hands-free computer interaction system.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Projects;
