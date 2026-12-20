import React, { useEffect } from 'react';
import './App.css';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Services from './components/Services';
import Works from './components/Works';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Experience from './components/Experience';

function App() {
  const [loaderVisible, setLoaderVisible] = React.useState(true);
  const [loaderLeaving, setLoaderLeaving] = React.useState(false);

  useEffect(() => {
    const reducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const requestFrame =
      window.requestAnimationFrame ||
      ((callback) => window.setTimeout(() => callback(performance.now()), 16));
    const cancelFrame =
      window.cancelAnimationFrame ||
      ((frameId) => window.clearTimeout(frameId));
    let loaderProgress = 0;
    let frameId;
    let leavingTimeout;
    let removalTimeout;

    document.body.classList.add('loading');

    const updateLoaderProgress = () => {
      loaderProgress = Math.min(loaderProgress + (loaderProgress < 70 ? 1.7 : 0.65), 100);
      const percentage = document.querySelector('.loader-percentage');
      if (percentage) percentage.textContent = `${Math.floor(loaderProgress).toString().padStart(2, '0')}%`;

      if (loaderProgress < 100) {
        frameId = requestFrame(updateLoaderProgress);
      } else {
        leavingTimeout = window.setTimeout(() => setLoaderLeaving(true), reducedMotion ? 50 : 180);
        removalTimeout = window.setTimeout(() => {
          setLoaderVisible(false);
          document.body.classList.remove('loading');
        }, reducedMotion ? 350 : 850);
      }
    };

    frameId = requestFrame(updateLoaderProgress);

    const cursor = document.querySelector('.cursor-orb');
    const scrollProgress = document.querySelector('.site-progress');

    const moveCursor = (event) => {
      if (cursor) {
        cursor.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
      }
    };

    const updateScrollProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const value = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
      if (scrollProgress) scrollProgress.style.width = `${value}%`;
    };

    const reveal = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('in-view');
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll('.service-item, .featured-project, .about-container, .timeline-item, .contact-layout').forEach((item) => reveal.observe(item));
    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    updateScrollProgress();

    return () => {
      cancelFrame(frameId);
      window.clearTimeout(leavingTimeout);
      window.clearTimeout(removalTimeout);
      document.body.classList.remove('loading');
      reveal.disconnect();
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('scroll', updateScrollProgress);
    };
  }, []);

  return (
    <div className="App">
      <div className="cursor-orb" aria-hidden="true" />
      <div className="site-progress" aria-hidden="true" />
      {loaderVisible && (
        <div className={`portfolio-loader ${loaderLeaving ? 'is-leaving' : ''}`} role="status" aria-label="Loading portfolio">
          <div className="loader-grid" aria-hidden="true" />
          <div className="loader-topline">
            <span>VINAYAK JAT</span>
            <span>PORTFOLIO / 2026</span>
          </div>
          <div className="loader-mark" aria-hidden="true">
            <span className="loader-ring loader-ring-one" />
            <span className="loader-ring loader-ring-two" />
            <span className="loader-v">V</span>
          </div>
          <div className="loader-brand">
            <span className="loader-brand-line"><b>BUILDING</b></span>
            <span className="loader-brand-line"><i>DIGITAL WORLDS</i></span>
          </div>
          <div className="loader-bottom">
            <div className="loader-track"><span /></div>
            <span className="loader-percentage">00%</span>
          </div>
        </div>
      )}
      <Navbar />
      <Hero />
      <Services />
      <Works />
      <About />
      <Experience />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
