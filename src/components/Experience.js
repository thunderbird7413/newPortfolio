import React, { useEffect, useRef } from 'react';
import './Experience.css';

const Experience = () => {
  const experienceEntries = [
    {
      year: '2025 - Present',
      title: 'GFG Campus Ambassador',
      company: 'Geeks for Geeks',
      description: 'Campus ambassador of Geeks for Geeks in my college.',
    },
    {
      year: 'Summer Intern 2025',
      title: 'Backend Developer',
      company: 'Anugat AI',
      description: 'Developed backend architecture of 2 useful products.',
    },
    {
      year: '2025 - Present',
      title: 'Founding Engineer',
      company: 'yagya Industries',
      description: 'Developed the Waste Management Automation Platform.',
    },
    {
      year: 'All time',
      title: 'Freelancer',
      company: 'Collaborate with clients',
      description: 'Developed end to end products for clients.',
    }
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
          <span className="section-number">04</span> {/* Updated section number */}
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