import React, { useEffect, useRef } from 'react';
import './Experience.css';

const Experience = () => {
  const experienceEntries = [
    {
      year: 'Jan 2026 - Apr 2026',
      title: 'Web Development Head',
      company: 'Career Development Cell, IIT Roorkee',
      description: 'Led a 5-member team in redesigning and deploying the event website for 800+ participants and 50+ events.',
    },
    {
      year: 'May 2025 - July 2025',
      title: 'Backend Developer and Cloud Infrastructure Intern',
      company: 'Skalrhealth.ai',
      description: 'Engineered an AI-powered patient communication backend and Asynchronous Notification processing system.',
    },
    {
      year: 'Apr 2025 - May 2025',
      title: 'Backend Developer Intern',
      company: 'Anugat AI',
      description: 'Engineered the Backend of Samayak(University Managment System) and Sarthak(AI Chatbot)',
    },
    {
      year: 'Feb 2024 - May 2025',
      title: 'Development Head',
      company: 'UBA IIT Roorkee',
      description: `Maintained and updated the organization's web platform, contributing frontend development and site updates.`,
    },
    {
      year: 'Sept 2023 - Oct 2023',
      title: 'Developer',
      company: 'Thomso IIT Roorkee',
      description: `Responsible for handling the overall development of the Thomso'23 Website.`,
    },
    {
      year: 'Jan 2023 - Dec 2023',
      title: 'Mentor',
      company: 'Physics Wallah',
      description: 'Mentored a batch of students for their JEE preparation.',
    },
  ];

  const timelineRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          } else {
            entry.target.classList.remove('visible');
          }
        });
      },
      {
        threshold: 0.1, // Trigger when 10% of the item is visible
      }
    );

    const items = timelineRef.current.querySelectorAll('.timeline-item');
    items.forEach((item) => {
      observer.observe(item);
    });

    return () => {
      items.forEach((item) => {
        observer.unobserve(item);
      });
    };
  }, []);

  return (
    <section className="experience-section" id="experience">
      <div className="experience-container">
        <div className="section-label">
          <span className="section-number">04</span>
          <span className="section-title">EXPERIENCE</span>
        </div>
        <h2>My Journey</h2>
        <div className="timeline" ref={timelineRef}>
          {experienceEntries.map((entry, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-year">{entry.year}</div>
              <div className="timeline-content">
                <h3>{entry.title}</h3>
                <p className="company">{entry.company}</p>
                <p className="description">{entry.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience; 