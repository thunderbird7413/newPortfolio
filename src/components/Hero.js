import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import './Hero.css';

const Hero = () => {
  const heroRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 1 }); // Wait for Navbar animation (approx 1s)

      tl.from(".hero-content h1", {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power3.out"
      })
        .from(".hero-content .subtitle.italic-text", {
          opacity: 0,
          y: 30,
          duration: 0.8,
          ease: "power3.out"
        }, "-=0.5") // Overlap by 0.5s
        .from(".hero-content .subtitle:not(.italic-text)", {
          opacity: 0,
          y: 30,
          duration: 0.8,
          ease: "power3.out"
        }, "-=0.6"); // Overlap slightly more

    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="hero" ref={heroRef}>
      <div className="hero-content">
        <h1>Crafting full stack digital experiences</h1>
        <p className="subtitle italic-text">from pixel-perfect designs</p>
        <p className="subtitle">to production-ready code.</p>
      </div>
    </div>
  );
};

export default Hero; 