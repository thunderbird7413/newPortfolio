import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import './Hero.css';

const Hero = () => {
  const handleMove = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 12;
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 12;
    event.currentTarget.style.setProperty('--mx', `${x}px`);
    event.currentTarget.style.setProperty('--my', `${y}px`);
  };

  return (
    <div className="hero" id="top" onMouseMove={handleMove}>
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-orb hero-orb-one" aria-hidden="true" />
      <div className="hero-orb hero-orb-two" aria-hidden="true" />
      <div className="hero-content">
        <p className="hero-kicker"><span /> Full-stack developer · India</p>
        <h1>
          <span>Ideas become</span>
          <strong>digital worlds.</strong>
        </h1>
        <p className="hero-intro">I’m not just building projects.<br></br>
I’m turning ideas into products people choose to use.</p>
        <div className="hero-actions">
          <a className="hero-primary" href="#works">Explore selected work <b>↗</b></a>
          <a className="hero-secondary" href="#contact">Start a project</a>
        </div>
      </div>
      {/* <div className="hero-index" aria-hidden="true">VJ<span>/</span>25</div> */}
    </div>
  );
};

export default Hero; 