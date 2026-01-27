import React, { useState, useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Works.css';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import CareerPathFinder from '../images/career-path-finder.png';
import Astriverse from '../images/Astriverse.png';
import Apple from "../images/Apple.png";
import Cinequest from "../images/Cinequest.png";
import UBA from "../images/UBA.png";
import McDonalds from "../images/McDonalds.png";
import Yagya from "../images/yagya.png";
gsap.registerPlugin(ScrollTrigger);

const Works = () => {
  const sectionRef = useRef(null);

  // Updated placeholder data for featured projects
  const featuredProjects = [

    {
      label: 'Featured Project',
      title: 'Yagya Industries',
      description: 'Built a waste management automation platform enabling users to schedule doorstep pickups via web and WhatsApp (Meta Cloud API).',
      technologies: [
        'Next.js',
        'Tailwind CSS',
        'Node.js',
        'MongoDB',
        'SEO Optimization',
        'Responsive Design'
      ],
      imageUrl: Yagya, // Placeholder image import
      liveLink: 'https://www.yagyaindustries.com/',
    },
    {
      label: 'Featured Project',
      title: 'Apple 2.0',
      description: 'Redesigned Apple’s official website with a fresh UI/UX approach focused on interactivity, accessibility, and seamless navigation. Built using HTML, CSS, and JavaScript, with modern design elements and animations to enhance user engagement and visual appeal.',
      technologies: ['Next.js', 'Framer Motion', 'Tailwind CSS'],
      imageUrl: Apple, // Placeholder image URL
      liveLink: 'https://chintu-developers-reimagine-round2.vercel.app/',
    },
    {
      label: 'Featured Project',
      title: 'McDonald’s 2.0',
      description: "Redesigned and enhanced the McDonald’s website for the Sheryians Coding School Reimagine Hackathon. Implemented a dynamic and immersive user experience using modern web technologies, smooth animations, interactive sliders, and advanced scrolling effects to push the boundaries of web design and functionality.",
      technologies: ['HTML', 'CSS', 'GSAP', 'Locomotive', 'jQuery', 'Swiper.js'],
      imageUrl: McDonalds,
      liveLink: 'https://chintu-developers-reimagine-round1.vercel.app/',
    },
    {
      label: 'Featured Project',
      title: 'Astriverse',
      description: ' We were tasked to build a platform (or extend one) that enables decision-makers to derive insights quickly, collaborate effectively, and communicate findings visually through an interactive 3D interface — turning complex datasets into simple, powerful visualizations.',
      technologies: [
        "Next.js",
        "Tailwind CSS",
        "Framer Motion",
        "Three.js",
        "Threebox",
        "Mapbox GL JS",
        "Node.js",
        "Express.js",
        "WebSocket (Socket.IO)",
        "MongoDB (Mongoose ODM)",
        "JWT-based (extendable)"
      ],
      imageUrl: Astriverse, // Placeholder image URL
      liveLink: '#',
    },
    {
      label: 'Featured Project',
      title: 'Cinequest',
      description: "Welcome to Cinequest, your ultimate destination for movie enthusiasts! Discover an extensive collection of films from all genres, curated just for you. Whether you're looking for the latest blockbuster or a hidden gem, our app makes finding your next favorite movie effortless. Dive in and start your cinematic journey with us today!",
      technologies: ['React.js', 'Web APIs'],
      imageUrl: Cinequest, // Placeholder image URL
      liveLink: 'https://cinequest.vercel.app/',
    },
    {
      label: 'Featured Project',
      title: 'Career Path Finder',
      description: 'A smart web platform that helps users discover ideal career paths based on their skills and interests. Integrates real-time job market trends, AI-based skill matching, and personalized roadmaps using React.js, Node.js, and MongoDB..',
      technologies: ['MERN Stack', 'AI', 'MongoDB', 'React.js', 'Node.js'],
      imageUrl: CareerPathFinder, // Placeholder image URL
      liveLink: 'https://career-path-finder.vercel.app/',
    },
    {
      label: 'Featured Project',
      title: 'UBA IITR',
      description: "Developing and automating key modules of the UBA website, including secure authentication, database integration, and RESTful APIs using Node.js, Express.js, and MongoDB. Improved data management and accessibility for a rural development initiative.",
      technologies: ['React.js', 'Mongodb', 'Node.js', 'Express.js'],
      imageUrl: UBA, // Placeholder image URL
      liveLink: 'https://uba.iitr.ac.in/',
    }
  ];

  const [visibleProjects, setVisibleProjects] = useState(4);
  const totalProjects = featuredProjects.length;

  const toggleVisibleProjects = () => {
    setVisibleProjects(prevVisible => (prevVisible === 4 ? totalProjects : 4));
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true
        }
      });

      // Animate section label
      tl.from(".section-label", { opacity: 0, x: -30, duration: 0.8, ease: "power3.out" });

      // Animate projects with alternating directions
      const projects = gsap.utils.toArray(".featured-project");
      projects.forEach((project, i) => {
        gsap.from(project, {
          scrollTrigger: {
            trigger: project,
            start: "top 80%",
            toggleActions: "play none none reverse"
          },
          opacity: 0,
          x: i % 2 === 0 ? -100 : 100, // Left for even (0, 2...), Right for odd (1, 3...)
          duration: 1,
          ease: "power3.out"
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [visibleProjects]); // Re-run when visibleProjects changes

  // Refresh ScrollTrigger when projects expand/collapse
  useLayoutEffect(() => {
    ScrollTrigger.refresh();
  }, [visibleProjects]);

  return (
    <section
      className="works-section"
      id="works"
      ref={sectionRef}
    >
      <div className="works-container">
        <div className="section-label">
          <span className="section-number">02</span>
          <span className="section-title">WORKS</span>
        </div>
        {featuredProjects.slice(0, visibleProjects).map((project, index) => (
          <div key={index} className={`featured-project ${index % 2 === 0 ? 'left-image' : 'right-image'}`}>
            <div className="project-image">
              <img src={project.imageUrl} alt={project.title} />
            </div>
            <div className="project-details">
              <div className="project-label">{project.label}</div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-technologies">
                {project.technologies.map((tech, techIndex) => (
                  <span key={techIndex} className="technology-tag">{tech}</span>
                ))}
              </div>
              <div className="project-links">
                {project.githubLink && <a href={project.githubLink} target="_blank" rel="noopener noreferrer"><FaGithub /></a>}
                {project.liveLink && <a href={project.liveLink} target="_blank" rel="noopener noreferrer"><FaExternalLinkAlt /></a>}
              </div>
            </div>
          </div>
        ))}
        {totalProjects > 4 && (
          <div className="view-more-container">
            <button className="view-more-button" onClick={toggleVisibleProjects}>
              {visibleProjects === 4 ? 'VIEW MORE' : 'SHOW LESS'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Works; 