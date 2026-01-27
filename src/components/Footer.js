import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Footer.css';
import { FaInstagram, FaTwitter, FaLinkedin } from 'react-icons/fa'; // Import social icons

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 95%",
          once: true
        }
      });

      tl.from("p", { opacity: 0, y: 20, duration: 0.8, ease: "power3.out" })
        .from(".social-icons a", {
          opacity: 0,
          y: 20,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out"
        }, "-=0.6");

    }, footerRef);

    return () => ctx.revert();
  }, []);

  const currentYear = new Date().getFullYear();
  return (
    <footer
      className="footer-section"
      ref={footerRef}
    >
      <div className="footer-container">
        <p>Connect with me on social media</p>
        <div className="social-icons">
          <a href="https://www.instagram.com/vinayak._jat/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></a>
          <a href="https://www.linkedin.com/in/vinayak-jat-b0b865291/" target="_blank" rel="noopener noreferrer" aria-label="Twitter"><FaLinkedin /></a>
          <a href="https://twitter.com/@vinayak_jat7413" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FaTwitter /></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 