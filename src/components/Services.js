import React, { useState, useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Services.css';

const skillGroups = [
  {
    name: 'Frontend',
    description: 'Interfaces that feel fast, clear, and alive.',
    skills: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
    project: 'Chalkline',
    projectType: 'Real-time collaborative whiteboard',
    metric: '75%',
    metricLabel: 'fewer drawing preview events',
    detail: 'Built a smoother live drawing experience with client-side throttling at 120 Hz.',
    projectNote: 'React.js · Socket.IO · Canvas API',
  },
  {
    name: 'Backend & APIs',
    description: 'Reliable services, thoughtful APIs, and real-time systems.',
    skills: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'WebSockets', 'Socket.IO'],
    project: 'Skalrhealth.ai',
    projectType: 'AI-powered patient communication',
    metric: '71%',
    metricLabel: 'lower P95 API latency',
    detail: 'Introduced event-driven asynchronous notifications across patient communication workflows.',
    projectNote: 'Node.js · Express.js · Azure OpenAI · Twilio',
  },
  {
    name: 'Cloud & DevOps',
    description: 'Cloud-native workflows designed for resilience and scale.',
    skills: ['Microsoft Azure', 'Azure Functions', 'Azure Queue Storage', 'Docker', 'Git', 'GitHub Actions', 'CI/CD'],
    project: 'Skalrhealth.ai',
    projectType: 'Backend & cloud infrastructure internship',
    metric: '2',
    metricLabel: 'serverless Azure Functions',
    detail: 'Used queues and serverless processing to improve delivery speed and fault handling.',
    projectNote: 'Azure Functions · Queue Storage · SendGrid · Twilio',
  },
  {
    name: 'Data systems',
    description: 'Persistent, queryable data that keeps product state dependable.',
    skills: ['MongoDB', 'MySQL', 'SQL'],
    project: 'Chalkline',
    projectType: 'Collaborative editing with persistent history',
    metric: '100%',
    metricLabel: 'state recovery across 10 client rejoins',
    detail: 'Versioned action history and MongoDB persistence restored every tested client session.',
    projectNote: 'MongoDB · versioned actions · automatic reconnection',
  },
  {
    name: 'AI & Tooling',
    description: 'Building interoperable AI tools with observable execution flows.',
    skills: ['Python', 'MCP', 'JSON-RPC', 'OpenTelemetry'],
    project: 'Nasiko',
    projectType: 'MCP-enabled AI agent orchestration',
    metric: '11',
    metricLabel: 'developer interfaces',
    detail: 'Connected MCP tools through REST APIs and CLI commands, with execution-level observability.',
    projectNote: 'Python · FastAPI · MCP · JSON-RPC · OpenTelemetry',
  },
  {
    name: '3D & Geospatial',
    description: 'Making complex spatial data feel immediate and explorable.',
    skills: ['Three.js', 'Mapbox', 'Threebox'],
    project: 'Astrikos',
    projectType: '3D geospatial intelligence platform',
    metric: '2.2×',
    metricLabel: 'rendering throughput',
    detail: 'Used GPU instancing to render 100 buildings while reducing draw calls by 98.6%.',
    projectNote: 'Three.js · Mapbox · Threebox',
  },
  {
    name: 'Foundations',
    description: 'Computer science fundamentals behind maintainable engineering.',
    skills: ['C++', 'Data Structures & Algorithms', 'OOP', 'Operating Systems', 'DBMS', 'Computer Networks'],
    project: 'Open source',
    projectType: 'Contributions across omegaUp & OpenStreetMap',
    metric: '10',
    metricLabel: 'merged pull requests',
    detail: 'Contributed bug fixes, code improvements, and automated tests across open-source projects.',
    projectNote: 'omegaUp · OpenStreetMap (3DMR)',
  },
];

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
  const [activeGroupIndex, setActiveGroupIndex] = useState(0);
  const [activeSkill, setActiveSkill] = useState(skillGroups[0].skills[0]);
  const activeGroup = skillGroups[activeGroupIndex];

  const selectGroup = (index) => {
    setActiveGroupIndex(index);
    setActiveSkill(skillGroups[index].skills[0]);
  };

  return (
    <section className="services-section" id="services" aria-labelledby="toolkit-heading">
      <div className="toolkit-container">
        <div className="toolkit-heading">
          <div>
            <div className="section-label">
              <span className="section-number">01</span>
              <span className="section-title">THE TOOLKIT</span>
            </div>
            <h2 id="toolkit-heading">The tools<br />behind the work.</h2>
          </div>
        </div>

        <div className="toolkit-console">
          <nav className="toolkit-categories" aria-label="Skill categories">
            <p className="toolkit-nav-label"></p>
            {skillGroups.map((group, index) => (
              <button
                key={group.name}
                type="button"
                className={`toolkit-category ${activeGroupIndex === index ? 'active' : ''}`}
                onClick={() => selectGroup(index)}
                aria-pressed={activeGroupIndex === index}
              >
                <span className="toolkit-category-index">0{index + 1}</span>
                <span>{group.name}</span>
                <span className="toolkit-category-arrow" aria-hidden="true">↗</span>
              </button>
            ))}
            <a className="toolkit-contact-link" href="#contact">Have a project? <span>Let’s talk ↗</span></a>
          </nav>

          <div className="toolkit-display" key={activeGroup.name}>
            {/* <div className="toolkit-display-top">
              <span className="toolkit-overline">DISCIPLINE / 0{activeGroupIndex + 1}</span>
              <span className="toolkit-status"><i /> IN PRACTICE</span>
            </div> */}

            <h3>{activeGroup.name}</h3>
            <p className="toolkit-description">{activeGroup.description}</p>

            <div className="toolkit-skill-list" aria-label={`${activeGroup.name} technologies`}>
              {activeGroup.skills.map((skill, index) => (
                <button
                  type="button"
                  key={skill}
                  className={`toolkit-skill ${activeSkill === skill ? 'selected' : ''}`}
                  onClick={() => setActiveSkill(skill)}
                  aria-pressed={activeSkill === skill}
                  style={{ '--skill-index': index }}
                >
                  {skill}
                  <span aria-hidden="true">↗</span>
                </button>
              ))}
            </div>

            <div className="toolkit-proof">
              {/* <div className="toolkit-proof-heading">
                <span>CATEGORY CASE STUDY</span>
                <span className="toolkit-proof-skill">SELECTED · {activeSkill}</span>
              </div> */}
              <div className="toolkit-proof-content">
                <div className="toolkit-metric">
                  <strong>{activeGroup.metric}</strong>
                  <span>{activeGroup.metricLabel}</span>
                </div>
                <div className="toolkit-proof-copy">
                  <p className="toolkit-project-name">{activeGroup.project}</p>
                  <p className="toolkit-project-type">{activeGroup.projectType}</p>
                  <p className="toolkit-project-detail">{activeGroup.detail}</p>
                  <span className="toolkit-project-stack">{activeGroup.projectNote}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
