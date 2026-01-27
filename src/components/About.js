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
          <div className="about-image-placeholder"></div>
        </div>
        <div className="about-right">
          <div className="section-label">
            <span className="section-number">03</span>
            <span className="section-title">ABOUT ME</span>
          </div>
          <h2>Crafting Scalable Digital Products That Empower Users</h2>
          <p style={{ textAlign: "left" }}>&rarr; I am a results-driven full stack developer with extensive experience in designing, developing, and deploying scalable web applications. With a comprehensive understanding of both frontend and backend development, I consistently deliver robust and efficient software solutions that meet complex business requirements.
            <br></br>
            <br></br>
            &rarr; My work is characterized by a commitment to best practices, clean code, and thoughtful system architecture, ensuring reliability, maintainability, and optimal performance. I am dedicated to continuous professional growth and adept at adapting to evolving technologies and project demands.
            <br></br>
            <br></br>
            &rarr; I approach challenges with analytical rigor and a strategic mindset, striving to produce solutions that not only fulfill immediate objectives but also support long-term organizational goals.</p>
          <a href="mailto:vinayakjat.ps11@gmail.com" className="contact-button">
            GET IN TOUCH
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;