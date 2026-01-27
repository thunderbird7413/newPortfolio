import React, { useRef, useLayoutEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import emailjs from '@emailjs/browser';
import './Contact.css';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef(null);
  const formRef = useRef();
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true
        }
      });

      tl.from(".section-label", { opacity: 0, x: -30, duration: 0.8, ease: "power3.out" })
        .from(".contact-info-block", { opacity: 0, x: -30, duration: 0.8, ease: "power3.out" }, "-=0.6")
        .from(".contact-form-block", { opacity: 0, x: 30, duration: 0.8, ease: "power3.out" }, "-=0.8")
        .from(".form-group", {
          opacity: 0,
          y: 20,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out"
        }, "-=0.4")
        .from(".submit-button", { opacity: 0, y: 20, duration: 0.6, ease: "power3.out" }, "-=0.4");

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMessage("");
    setErrorMessage("");

    emailjs
      .sendForm(
        process.env.REACT_APP_EMAILJS_SERVICE_ID,
        process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
        formRef.current,
        {
          publicKey: process.env.REACT_APP_EMAILJS_PUBLIC_KEY,
        }
      )
      .then(
        () => {
          setLoading(false);
          setSuccessMessage("Message sent successfully!");
          e.target.reset();
          setTimeout(() => {
            setSuccessMessage("");
          }, 5000);
        },
        (error) => {
          setLoading(false);
          setErrorMessage("Failed to send message. Please try again.");
          console.error('FAILED...', error.text);
        },
      );
  };

  return (
    <section
      className="contact-section"
      id="contact"
      ref={sectionRef}
    >
      <div className="contact-container">
        <div className="section-label">
          <span className="section-number">05</span>
          <span className="section-title">CONTACT</span>
        </div>
        <div className="contact-layout">
          <div className="contact-info-block">
            <h2>How can I help you about your project?</h2>
            <p>IIT Roorkee<br />Roorkee, Uttarakhand, India</p>
            <p>vinayakjat.ps11@gmail.com</p>
            <p>+91 7413882214</p>
          </div>
          <div className="contact-form-block">
            <p>Need assistance more about the services or discuss about the project? Or just drop a hii to connect!!</p>
            <form className="contact-form" ref={formRef} onSubmit={sendEmail}>
              <div className="form-group">
                <label htmlFor="name">What is your name *</label>
                <input type="text" id="name" name="from_name" required />
              </div>
              <div className="form-group">
                <label htmlFor="email">Your email address *</label>
                <input type="email" id="email" name="user_email" required />
              </div>
              <div className="form-group">
                <label htmlFor="message">Tell us about your project *</label>
                <textarea id="message" name="message" rows="4" required></textarea>
              </div>
              <div style={{ marginBottom: '1rem' }}>
                {loading && <p style={{ color: '#fff' }}>Sending...</p>}
                {successMessage && <p style={{ color: '#4caf50' }}>{successMessage}</p>}
                {errorMessage && <p style={{ color: '#f44336' }}>{errorMessage}</p>}
              </div>
              <button type="submit" className="submit-button" disabled={loading}>
                {loading ? 'SENDING...' : 'SUBMIT'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;