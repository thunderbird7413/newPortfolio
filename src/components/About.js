import React from 'react';
import './About.css';

const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <div className="about-left">
          <div className="about-photo-frame">
            <img
              className="about-photo"
              src="/Professional%20Photo.jpeg"
              alt="Vinayak Jat"
              loading="lazy"
            />
          </div>
        </div>
        <div className="about-right">
          <div className="section-label">
            <span className="section-number">03</span>
            <span className="section-title">ABOUT ME</span>
          </div>
          <h2>Crafting Scalable Digital Products That Empower Users</h2>
          <p style={{ textAlign: "left" }}>I’m a software engineer passionate about building reliable, intelligent, and user-focused digital products. My interests lie in software development, artificial intelligence, backend systems, and creating tools that solve practical problems.
            <br></br>
            I enjoy turning ideas into well-structured applications—from designing the architecture and writing clean code to testing, deploying, and improving the final product. I’m especially interested in developing AI-powered solutions that are useful, scalable, and easy to understand.
<br></br>
            I’m continuously learning, experimenting with new technologies, and challenging myself to become a better problem-solver. For me, engineering is not only about writing code; it’s about understanding people’s needs, making thoughtful decisions, and building products that create real value.</p>
          <a className="contact-button" href="#contact">
            GET IN TOUCH ↗
          </a>
        </div>
      </div>
    </section>
  );
};

export default About; 