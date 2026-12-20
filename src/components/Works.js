import React, { useState } from 'react';
import './Works.css';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import CareerPathFinder from '../images/career-path-finder.png';
import Astriverse from '../images/Astriverse.png';
import Apple from "../images/Apple.png";
import Cinequest from "../images/Cinequest.png";
import UBA from "../images/UBA.png";
import McDonalds from "../images/McDonalds.png";
import Yagya from "../images/yagya.png";

const Works = () => {
  const [expandedProject, setExpandedProject] = useState(null);

  const featuredProjects = [

    {
      label: 'Hackathon Winner',
      title: 'Nasiko',
      description: 'Extended an open-source AI orchestration platform with end-to-end Model Context Protocol integration, automating server onboarding with artifact detection, Docker Compose validation, versioned storage, and AST-driven manifest generation.',
      technologies: ['Python', 'FastAPI', 'MCP', 'JSON-RPC', 'Docker', 'OpenTelemetry'],
      imageUrl: '/Nasiko.png',
      imageAlt: 'Nasiko project screenshot',
      resumeBullets: [
        'Expanded an open-source AI orchestration platform with end-to-end Model Context Protocol (MCP) integration automating server onboarding through artifact detection, Docker Compose validation, versioned storage, and AST-driven manifest generation.',
        'Enabled programmatic integration and management of AI tools through 11 developer interfaces (7 REST APIs and 4 CLI commands) supporting server discovery, manifest inspection, agent association, and dynamic tool invocation.',
        'Engineered a protocol-agnostic execution layer by bridging stdio/JSON-RPC with HTTP integrating OpenTelemetry for execution-level observability and validating system functionality through 10 automated tests.',
      ],
      githubLink: null,
      pullRequestLink: 'https://github.com/Nasiko-Labs/nasiko/pull/34',
      liveLink: null,
    },
    {
      label: '3D Geospatial Intelligence',
      title: 'Astrikos',
      description: 'Engineered a 3D geospatial engine with Three.js and GPU instancing, scaling real-time visualization while optimizing asset delivery and rendering performance.',
      technologies: ['Next.js', 'Three.js', 'Mapbox', 'Threebox', 'MongoDB', 'Socket.IO'],
      imageUrl: '/Astrikos.png',
      imageAlt: 'Astrikos project screenshot',
      resumeBullets: [
        'Engineered a 3D geospatial engine using Three.js and GPU instancing achieving 2.2x rendering throughput across 100 buildings and reducing draw calls by 98.6%.',
        'Reduced asset storage by 80.3% using SHA-256 deduplication and accelerated GLB loading by 62.8% through Meshopt compression at emulated 100 Mbps.',
        'Scaled real-time visualization to 100 concurrent authenticated WebSocket clients delivering 2,000 updates without loss in load tests using Socket.IO and shared polling.',
      ],
      githubLink: null,
      liveLink: 'https://astrikos-staging-web-oekx.onrender.com/',
    },
    {
      label: 'Real-Time Collaboration',
      title: 'Chalkline',
      description: 'Built a collaborative whiteboard with live drawing, server-ordered edits, role-based access, personalized undo/redo, and persistent action history.',
      technologies: ['React.js', 'Node.js', 'Express.js', 'Socket.IO', 'MongoDB', 'Canvas API'],
      imageUrl: '/Chalkline.png',
      imageAlt: 'Chalkline project screenshot',
      resumeBullets: [
        'Reduced drawing preview events by 75% at 120 Hz using client-side throttling with WebSockets and Socket.IO.',
        'Synchronized 200 edits across 10 concurrent editors at 56 ms p95 latency in local tests using server-side ordering 3-tier RBAC and personalized undo/redo.',
        'Achieved 100% state recovery across 10 client rejoins using MongoDB persistence, versioned action history and automatic reconnection.',
      ],
      githubLink: null,
      liveLink: 'https://collaborativewhiteboard-2vr4.onrender.com/',
    },
    {
      label: 'Concurrent Payment Reconciliation Service',
      title: 'SettleFlow',
      technologies: ['Go', 'Gin', 'PostgreSQL', 'React', 'Goroutines', 'Idempotency'],
      imageUrl: '/SettleFlow.png',
      imageAlt: 'SettleFlow project screenshot',
      resumeBullets: [
        'Built and deployed a Go (Golang) API with Gin and PostgreSQL to reconcile partial payments, track invoice balances and expose job status to a React dashboard.',
        'Implemented a bounded pool of four goroutines with a buffered channel and a durable job queue. Workers reclaim expired leases after a restart and retry transient failures with backoff.',
        'Prevented duplicate credits with idempotency keys and row-level locks. Verified zero incorrect balances across 6,400 synthetic payments in 12 local database benchmark runs.',
      ],
      githubLink: null,
      liveLink: 'https://settleflow-4u0w.onrender.com/',
    },
    {
      label: 'Automated Invoice Decision Engine',
      title: 'Ledgerline',
      technologies: ['Next.js App Router', 'Tailwind CSS', 'Anthropic API', 'PDF extraction', 'Audit trail'],
      imageUrl: '/Ledgerline.png',
      imageAlt: 'Ledgerline project screenshot',
      resumeBullets: [
        'A live, end-to-end web app that processes vendor invoices (PDFs), extracts the data with an LLM, cross-references a purchase-order database, and makes a deterministic approval decision — with a full audit trail for a human to verify the AI\'s work.',
        'Stack: Next.js (App Router) · Tailwind CSS (dark theme) · Anthropic API for PDF extraction · embedded mock database (no setup, no credentials to persist).',
      ],
      githubLink: 'https://github.com/thunderbird7413/zamp_ai_ps1/tree/master#ledgerline--automated-invoice-decision-engine',
      liveLink: 'https://zamp-ai-ps1.onrender.com/',
    },
    {
      label: 'AI Career Discovery',
      title: 'Career Path Finder',
      description: 'A smart web platform that helps users discover ideal career paths based on their skills and interests. Integrates real-time job market trends, AI-based skill matching, and personalized roadmaps using React.js, Node.js, and MongoDB..',
      technologies: ['MERN Stack', 'AI', 'MongoDB', 'React.js', 'Node.js'],
      imageUrl: CareerPathFinder, // Placeholder image URL
      githubLink: null,
      liveLink: 'https://career-path-finder.vercel.app/',
    },
    {
      label: 'Interactive Website Redesign',
      title: 'Apple 2.0',
      description: 'Redesigned Apple’s official website with a fresh UI/UX approach focused on interactivity, accessibility, and seamless navigation. Built using HTML, CSS, and JavaScript, with modern design elements and animations to enhance user engagement and visual appeal.',
      technologies: ['Next.js', 'Framer Motion', 'Tailwind CSS'],
      imageUrl: Apple, // Placeholder image URL
      githubLink: null,
      liveLink: 'https://apple-second-gen.vercel.app/',
    },
    {
      label: 'Immersive Web Redesign',
      title: 'McDonald’s 2.0',
      description: "Redesigned and enhanced the McDonald’s website for the Sheryians Coding School Reimagine Hackathon. Implemented a dynamic and immersive user experience using modern web technologies, smooth animations, interactive sliders, and advanced scrolling effects to push the boundaries of web design and functionality.",
      technologies: ['HTML', 'CSS', 'GSAP', 'Locomotive', 'jQuery', 'Swiper.js'],
      imageUrl: McDonalds,
      githubLink: null,
      liveLink: 'https://mcdonalds-second-gen.vercel.app/',
    },
    {
      label: 'Movie Discovery Platform',
      title: 'Cinequest',
      description: "Welcome to Cinequest, your ultimate destination for movie enthusiasts! Discover an extensive collection of films from all genres, curated just for you. Whether you're looking for the latest blockbuster or a hidden gem, our app makes finding your next favorite movie effortless. Dive in and start your cinematic journey with us today!",
      technologies: ['React.js', 'Web APIs'],
      imageUrl: Cinequest, // Placeholder image URL
      githubLink: null,
      liveLink: 'https://cinequest.vercel.app/',
    },
    {
      label: 'Waste Management Platform',
      title: 'Yagya Industries',
      description: 'Built a waste management automation platform enabling users to schedule doorstep pickups via web and WhatsApp (Meta Cloud API).',
      technologies: ['Next.js', 'Tailwind CSS', 'Node.js', 'MongoDB', 'SEO Optimization', 'Responsive Design'],
      imageUrl: Yagya,
      imageAlt: 'Yagya Industries project screenshot',
      githubLink: null,
      liveLink: 'https://www.yagyaindustries.com/',
    },
    {
      label: '3D Geospatial Analytics',
      title: 'Astriverse',
      description: 'A platform that helps decision-makers derive insights, collaborate, and communicate findings through an interactive 3D interface for visualizing complex datasets.',
      technologies: ['Next.js', 'Three.js', 'Threebox', 'Mapbox GL JS', 'Node.js', 'Express.js', 'Socket.IO', 'MongoDB'],
      imageUrl: Astriverse,
      githubLink: null,
      liveLink: null,
    },
    {
      label: 'Rural Development Platform',
      title: 'UBA IITR',
      description: 'Developing and automating key modules of the UBA website, including secure authentication, database integration, and RESTful APIs using Node.js, Express.js, and MongoDB. Improved data management and accessibility for a rural development initiative.',
      technologies: ['React.js', 'MongoDB', 'Node.js', 'Express.js'],
      imageUrl: UBA,
      githubLink: null,
      liveLink: 'https://uba.iitr.ac.in/',
    },
  ];

  return (
    <section className="works-section" id="works">
      <div className="works-container">
        <div className="section-label">
          <span className="section-number">02</span>
          <span className="section-title">WORKS</span>
        </div>
        <div className="works-grid">
          {featuredProjects.map((project, index) => {
            const isExpanded = expandedProject === project.title;
            const projectDetailsId = `project-details-${index}`;

            return (
              <article
                key={project.title}
                aria-label={project.title}
                className={`featured-project ${project.visual ? 'art-project' : ''} ${isExpanded ? 'is-expanded' : ''}`}
              >
                <div className="project-image">
                  {project.imageUrl ? (
                    <img src={project.imageUrl} alt={project.imageAlt || ''} />
                  ) : (
                    <div className={`project-art project-art-${project.visual}`} aria-hidden="true">
                      <span className="project-art-orbit" />
                      <span className="project-art-label">{project.artLabel}</span>
                      <strong>{project.title}</strong>
                      <span className="project-art-caption">{project.artCaption}</span>
                      <span className="project-art-coordinate">VJ / 0{index + 1}</span>
                    </div>
                  )}
                </div>
                <div className="project-preview" aria-hidden="true">
                  <div className="project-label">{project.label}</div>
                  <h3>{project.title}</h3>
                  <span className="project-preview-hint">HOVER TO EXPLORE <b>↗</b></span>
                </div>
                <button
                  type="button"
                  className="project-toggle"
                  aria-label={`${isExpanded ? 'Close' : 'View'} ${project.title} details`}
                  aria-expanded={isExpanded}
                  aria-controls={projectDetailsId}
                  onClick={(event) => {
                    if (isExpanded) {
                      setExpandedProject(null);
                      event.currentTarget.blur();
                    } else {
                      setExpandedProject(project.title);
                    }
                  }}
                >
                  {isExpanded ? 'CLOSE' : 'VIEW DETAILS'} <span aria-hidden="true">{isExpanded ? '−' : '+'}</span>
                </button>
                <div className="project-overlay" id={projectDetailsId}>
                  <div className="project-details">
                    <div className="project-label">{project.label}</div>
                    <h3>{project.title}</h3>
                    {project.resumeBullets ? (
                      <ul className="project-resume-points">
                        {project.resumeBullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                      </ul>
                    ) : (
                      <p>{project.description}</p>
                    )}
                    <div className="project-technologies">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="technology-tag">{tech}</span>
                      ))}
                    </div>
                    <div className="project-links">
                      {project.githubLink && <a href={project.githubLink} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} source code`}><FaGithub /><span>Source code</span></a>}
                      {project.pullRequestLink && <a href={project.pullRequestLink} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} pull request`}><FaGithub /><span>View pull request</span></a>}
                      {project.liveLink && <a href={project.liveLink} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} live demo`}><FaExternalLinkAlt /><span>Live demo</span></a>}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Works; 