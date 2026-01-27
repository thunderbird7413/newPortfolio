import React, { useState, useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import './Navbar.css';
import { IoMdHome } from "react-icons/io";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Portfolio (Logo) from Left
      gsap.from(".navbar-logo", {
        x: -100,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      });

      // Nav menus from Top
      gsap.from(".navbar-links .navbar-item", {
        y: -50,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out"
      });

      // Explore from Right
      // Targeting the last child which is "Explore" text. 
      // Note: In current JSX, "Explore" is a div with class "navbar-logo-end"
      // But there's another "navbar-logo-end" span inside "navbar-logo" div.
      // So be specific.
      gsap.from(".navbar > .navbar-logo-end", {
        x: 100,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      });

    }, navRef);

    return () => ctx.revert();
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="navbar" ref={navRef}>
      <div className="navbar-logo">
        {/* Placeholder for logo */}
        <span className="navbar-logo-end">Portfolio.</span>
      </div>
      <button className="hamburger-icon" onClick={toggleMenu}>
        &#9776; {/* Hamburger icon character */}
      </button>
      <ul className={`navbar-links ${isOpen ? 'open' : ''}`}>
        <li className="navbar-item home-icon"><a href="#"><IoMdHome /></a></li>
        <li className="navbar-item"><a href="#services">SERVICES</a></li>
        <li className="navbar-item"><a href="#works">WORKS</a></li>
        <li className="navbar-item"><a href="#about">ABOUT</a></li>
        <li className="navbar-item"><a href="#experience">EXPERIENCE</a></li>
        <li className="navbar-item"><a href="#contact">CONTACT</a></li>
      </ul>
      <div className="navbar-logo-end">
        Explore
      </div>
    </nav>
  );
};

export default Navbar; 