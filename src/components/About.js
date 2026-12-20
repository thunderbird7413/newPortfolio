import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true
        }
      });

      tl.from(".about-image-placeholder", { opacity: 0, scale: 0.9, duration: 1, ease: "power3.out" })
        .from(".section-label", { opacity: 0, x: -30, duration: 0.8, ease: "power3.out" }, "-=0.5")
        .from("h2", { opacity: 0, y: 30, duration: 0.8, ease: "power3.out" }, "-=0.6")
        .from("p", { opacity: 0, y: 20, duration: 0.8, ease: "power3.out" }, "-=0.6")
        .from(".contact-button", { opacity: 0, y: 20, duration: 0.6, ease: "power3.out" }, "-=0.6");

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="about-section"
      id="about"
      ref={sectionRef}
    >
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