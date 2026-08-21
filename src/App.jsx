import { useState } from "react";

import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Code2,
  Database,
  ExternalLink,
  FileCode2,
  Layers3,
  Mail,
  MapPin,
  Menu,
  Play,
  ShieldCheck,
  Sparkles,
  Terminal,
  TestTube2,
  Workflow,
  X
} from "lucide-react";

import "./index.css";

const profile = {
  name: "Kunal Singh",
  email: "prajapatikunal2483@gmail.com",
  phone: "+919717198795",
  location: "Greater Noida, Uttar Pradesh, India",
  linkedin: "https://www.linkedin.com/in/kunal-singh-34533b15b",
  github: "https://github.com/Kunal012483"
};

const projects = [
  {
    number: "01",
    category: "BUSINESS AUTOMATION",
    title: "Enterprise Vehicle Sales & Delivery Management System",
    shortDescription:
      "A complete sales-to-delivery operations system for automotive dealership workflows.",
    description:
      "Designed and developed an enterprise system covering lead assignment, quotation-to-finance conversion, document signing, invoicing, delivery operations and management reporting.",
    outcomes: [
      "Built a Zoho Creator delivery operations portal",
      "Created dashboard, driver assignment and delivery tracking modules",
      "Implemented digital checklist and vehicle inspection workflows",
      "Added e-signature capture with Zoho Sign",
      "Integrated Zoho Books for automated invoicing and payment synchronization",
      "Created Zoho Analytics dashboards for sales, delivery, finance and inventory",
      "Designed relational data models across Leads, Vehicles, Quotations, Finance, Delivery Orders and Drivers",
      "Implemented search, driver filtering and live dashboard refresh"
    ],
    tools: [
      "Zoho CRM",
      "Zoho Creator",
      "Zoho Sign",
      "Zoho Books",
      "Zoho Analytics",
      "Deluge",
      "REST API",
      "HTML",
      "CSS",
      "JavaScript"
    ],
    color: "orange"
  },
  {
    number: "02",
    category: "ZOHO AUTOMATION",
    title: "Autofix Garage Management App",
    shortDescription:
      "A role-based garage management application for administrative, customer and technician workflows.",
    description:
      "Developed a garage management application with role-based interfaces, technician assignment, service requests and structured operational data.",
    outcomes: [
      "Built separate Admin, Customer and Technician workflows",
      "Implemented Role-Based Access Control",
      "Automated technician assignment",
      "Created service request workflows",
      "Designed structured customer, technician and service data",
      "Improved reporting visibility for different user roles",
      "Created tailored interfaces for each role"
    ],
    tools: [
      "Zoho Creator",
      "Deluge",
      "SQL",
      "HTML",
      "CSS",
      "RBAC",
      "Workflow Automation"
    ],
    color: "blue"
  },
  {
    number: "03",
    category: "PYTHON & DATABASE",
    title: "Employee Management System",
    shortDescription:
      "A Python and SQL CRUD system for structured employee record management.",
    description:
      "Built a modular employee management application with database integration, normalized data structures and reusable CRUD operations.",
    outcomes: [
      "Implemented create, read, update and delete operations",
      "Designed a normalized database schema",
      "Added reliable employee record storage and retrieval",
      "Created modular and reusable Python functions",
      "Improved record management usability",
      "Validated CRUD operations against database rules"
    ],
    tools: [
      "Python",
      "SQL",
      "MySQL",
      "CRUD",
      "OOP",
      "Database Design"
    ],
    color: "green"
  },
  {
    number: "04",
    category: "COMPUTER VISION",
    title: "Real-Time Object Detector",
    shortDescription:
      "A live object detection pipeline built with Python, OpenCV and YOLO.",
    description:
      "Developed a real-time object detection system that processes webcam and video streams frame by frame using YOLO and OpenCV.",
    outcomes: [
      "Processed live webcam and video streams",
      "Implemented the YOLO object detection model",
      "Used the pre-trained COCO dataset",
      "Detected people, vehicles and everyday objects",
      "Applied NumPy-based image processing",
      "Optimized frame processing for smoother real-time performance",
      "Tested detection output across multiple object classes"
    ],
    tools: [
      "Python",
      "OpenCV",
      "YOLO",
      "NumPy",
      "Computer Vision",
      "Image Processing"
    ],
    color: "purple"
  },
  {
    number: "05",
    category: "PYTHON GAME DEVELOPMENT",
    title: "Space Shooter — 2D Arcade Game",
    shortDescription:
      "A fully playable 2D arcade game developed with Python and Pygame.",
    description:
      "Created a playable space shooter game using object-oriented design, sprite groups, collision detection and event-driven gameplay.",
    outcomes: [
      "Built a complete event-driven game loop",
      "Designed Player, Bullet and Enemy classes",
      "Implemented real-time collision detection",
      "Added sprite groups and independent update cycles",
      "Implemented score and lives systems",
      "Added timed enemy spawning",
      "Created restart and game-over state management",
      "Designed gameplay to run at approximately 60 FPS"
    ],
    tools: [
      "Python",
      "Pygame",
      "OOP",
      "Collision Detection",
      "Game Loop"
    ],
    color: "pink"
  }
];

const skillGroups = [
  {
    title: "Zoho Ecosystem",
    icon: Workflow,
    description:
      "Production-focused business application development and workflow automation.",
    skills: [
      ["Zoho Creator", 92],
      ["Deluge Scripting", 90],
      ["Zoho CRM", 86],
      ["Zoho Books", 78],
      ["Zoho Sign", 78],
      ["Zoho Analytics", 80]
    ],
    color: "orange"
  },
  {
    title: "Python & Backend",
    icon: Terminal,
    description:
      "Backend logic, automation scripts, APIs, CRUD systems and object-oriented programming.",
    skills: [
      ["Python", 88],
      ["REST API Integration", 86],
      ["CRUD Operations", 84],
      ["OOP", 80],
      ["SQL", 84],
      ["Workflow Logic", 90]
    ],
    color: "blue"
  },
  {
    title: "Frontend Development",
    icon: Code2,
    description:
      "Responsive interfaces, custom widgets and dashboard experiences.",
    skills: [
      ["HTML", 88],
      ["CSS", 84],
      ["JavaScript", 80],
      ["Responsive UI", 84],
      ["DOM Manipulation", 78],
      ["Custom Widgets", 86]
    ],
    color: "purple"
  },
  {
    title: "Data & Analytics",
    icon: BarChart3,
    description:
      "Structured data, KPI dashboards, reporting and business intelligence.",
    skills: [
      ["Data Modeling", 84],
      ["SQL Reporting", 84],
      ["Zoho Analytics", 82],
      ["Power BI", 65],
      ["Tableau", 62],
      ["Data Cleaning", 78]
    ],
    color: "green"
  },
  {
    title: "Testing & Quality",
    icon: TestTube2,
    description:
      "Debugging, API validation and workflow verification for reliable systems.",
    skills: [
      ["Manual Debugging", 88],
      ["REST API Testing", 82],
      ["Workflow Validation", 88],
      ["CRUD Verification", 82],
      ["Edge Case Analysis", 78],
      ["Production Debugging", 85]
    ],
    color: "pink"
  },
  {
    title: "Computer Vision",
    icon: Layers3,
    description:
      "Real-time image processing and object detection pipelines.",
    skills: [
      ["OpenCV", 80],
      ["YOLO", 76],
      ["NumPy", 78],
      ["Image Processing", 78],
      ["Video Processing", 76],
      ["Object Detection", 78]
    ],
    color: "orange"
  }
];

const technologies = [
  "Python",
  "JavaScript",
  "SQL",
  "Deluge",
  "HTML",
  "CSS",
  "REST API",
  "HTTP",
  "MySQL",
  "Zoho Creator",
  "Zoho CRM",
  "Zoho Books",
  "Zoho Sign",
  "Zoho Analytics",
  "OpenCV",
  "YOLO",
  "NumPy",
  "Pygame",
  "Power BI",
  "Tableau",
  "Excel",
  "Google Sheets"
];

const experience = [
  {
    date: "APRIL 2026",
    role: "Software Developer Intern",
    company: "Webo App Discovery · Greater Noida",
    details: [
      "Built and customized business applications using Zoho Creator",
      "Developed production Deluge scripts and workflow logic",
      "Integrated Zoho CRM with Zoho Creator",
      "Integrated Razorpay Payment Gateway through REST APIs",
      "Designed service request and technician assignment modules",
      "Debugged and maintained automation workflows across multiple modules"
    ]
  },
  {
    date: "2026",
    role: "B.Tech / B.E. CSE (AI&ML)",
    company: "I.T.S Engineering College",
    details: [
      "Studying computer science, artificial intelligence and machine learning",
      "Building projects across Python, databases, APIs and application development",
      "Developing a foundation in data structures, software engineering and problem solving"
    ]
  }
];

const education = [
  {
    year: "2026",
    title: "B.Tech / B.E. CSE (AI&ML)",
    institute: "I.T.S Engineering College"
  },
  {
    year: "2022",
    title: "Senior Secondary — Class 12",
    institute: "Paras Public School"
  },
  {
    year: "2020",
    title: "Secondary — Class 10",
    institute: "Paras Public School"
  }
];

const certifications = [
  {
    title: "AWS Academy Cloud Foundations",
    year: "2024"
  },
  {
    title: "Data Structures and Algorithms using C++",
    year: "2025"
  },
  {
    title: "Design to Deploy: A Full-Stack Web Journey",
    year: "2025"
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeSkillGroup, setActiveSkillGroup] = useState(0);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth"
    });

    setMenuOpen(false);
  };

  return (
    <div className="app">
      <nav className="navbar">
        <div className="container nav-content">
          <button
            className="brand"
            onClick={() => scrollToSection("home")}
          >
            KUNAL SINGH<span>.</span>
          </button>

          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <div className={`nav-links ${menuOpen ? "show" : ""}`}>
            <button onClick={() => scrollToSection("about")}>
              About
            </button>

            <button onClick={() => scrollToSection("expertise")}>
              Expertise
            </button>

            <button onClick={() => scrollToSection("work")}>
              Work
            </button>

            <button onClick={() => scrollToSection("journey")}>
              Journey
            </button>

            <button
              className="nav-cta"
              onClick={() => scrollToSection("contact")}
            >
              Contact <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      </nav>

      <main>
        <section id="home" className="hero container">
          <div className="hero-content">
            <p className="eyebrow">
              <span className="live-dot"></span>
              SOFTWARE DEVELOPER · AUTOMATION · DATA
            </p>

            <h1>
              Building the logic
              <br />
              behind <em>better work.</em>
            </h1>

            <p className="hero-description">
              I&apos;m Kunal Singh, a Software Developer and final-year
              CSE (AI&ML) student who builds automation systems, backend
              workflows, responsive interfaces, data dashboards and
              Python applications.
            </p>

            <div className="hero-actions">
              <button
                className="primary-button"
                onClick={() => scrollToSection("work")}
              >
                Explore my work <ArrowUpRight size={18} />
              </button>

             <a
                className="outline-button"
                href="/Kunal_Resume.pdf"
                download="Kunal_Resume.pdf"
              >
                Download resume <ArrowDown size={17} />
              </a>
            </div>

            <div className="hero-links">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn <ExternalLink size={14} />
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub <ExternalLink size={14} />
              </a>

              <a href={`mailto:${profile.email}`}>
                Email <Mail size={14} />
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-orb orb-orange"></div>
            <div className="hero-orb orb-purple"></div>

            <div className="developer-card">
              <div className="developer-card-top">
                <div className="window-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>

                <small></small>
              </div>

              <div className="developer-code">
                <p>
                  <span className="code-purple">class</span>{" "}
                  Developer:
                </p>

                <p>
                  &nbsp;&nbsp;focus = [
                </p>

                <p>
                  &nbsp;&nbsp;&nbsp;&nbsp;
                  <span className="code-orange">
                    &quot;automation&quot;
                  </span>
                  ,
                </p>

                <p>
                  &nbsp;&nbsp;&nbsp;&nbsp;
                  <span className="code-orange">
                    &quot;python&quot;
                  </span>
                  ,
                </p>

                <p>
                  &nbsp;&nbsp;&nbsp;&nbsp;
                  <span className="code-orange">
                    &quot;impact&quot;
                  </span>
                </p>

                <p>&nbsp;&nbsp;]</p>

                <p className="code-comment">
                  # build systems that matter
                </p>
              </div>
            </div>

            <div className="floating-label floating-top">
              01 — CREATE
            </div>

            <div className="floating-label floating-bottom">
              ● INTEGRATE
            </div>
          </div>
        </section>

        <section id="about" className="section container">
          <div className="section-intro">
            <p className="section-label">01 / About</p>

            <p className="section-counter">
              Software Developer · Greater Noida
            </p>
          </div>

          <div className="about-grid">
            <h2>
              I turn complex requirements into{" "}
              <em>usable systems.</em>
            </h2>

            <div className="about-copy">
              <p>
                I work across automation, backend development, frontend
                interfaces, databases, dashboards and testing. My strength
                is connecting business requirements with clean technical
                execution.
              </p>

              <p>
                Through Zoho Creator, CRM, Books, Sign and Analytics, I
                have built workflows for automotive delivery, finance,
                service operations and garage management. Through Python,
                SQL, OpenCV and Pygame, I have also built independent
                software and computer vision projects.
              </p>

              <div className="stat-grid">
                <div>
                  <strong>6+</strong>
                  <span>Core technology areas</span>
                </div>

                <div>
                  <strong>5</strong>
                  <span>End-to-end workflows</span>
                </div>

                <div>
                  <strong>5</strong>
                  <span>Featured projects</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="expertise" className="section expertise-section">
          <div className="container">
            <div className="section-intro">
              <p className="section-label">02 / Expertise</p>

              <p className="section-counter">
                Tools, platforms and problem-solving
              </p>
            </div>

            <div className="expertise-header">
              <h2>
                A toolkit built for{" "}
                <em>real problems.</em>
              </h2>

              <p>
                A broad technical foundation across development,
                automation, analytics, testing and computer vision.
              </p>
            </div>

            <div className="expertise-layout">
              <div className="skill-tabs">
                {skillGroups.map((group, index) => {
                  const Icon = group.icon;

                  return (
                    <button
                      key={group.title}
                      className={
                        activeSkillGroup === index
                          ? "skill-tab active"
                          : "skill-tab"
                      }
                      onClick={() => setActiveSkillGroup(index)}
                    >
                      <Icon size={20} />
                      <span>{group.title}</span>
                      <ArrowRight size={16} />
                    </button>
                  );
                })}
              </div>

              <div
                className={`skill-panel ${skillGroups[activeSkillGroup].color}`}
              >
                {(() => {
                  const group = skillGroups[activeSkillGroup];
                  const Icon = group.icon;

                  return (
                    <>
                      <div className="skill-panel-heading">
                        <div className="skill-panel-icon">
                          <Icon size={25} />
                        </div>

                        <div>
                          <p className="panel-label">
                            Technical category
                          </p>

                          <h3>{group.title}</h3>
                        </div>
                      </div>

                      <p className="skill-panel-description">
                        {group.description}
                      </p>

                      <div className="skill-bars">
                        {group.skills.map(([name, level]) => (
                          <div className="skill-bar-item" key={name}>
                            <div className="skill-bar-label">
                              <span>{name}</span>
                              <span>{level}%</span>
                            </div>

                            <div className="skill-track">
                              <div
                                className="skill-progress"
                                style={{ width: `${level}%` }}
                              ></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </>
                  );
                })()}
              </div>
            </div>

            <div className="technology-cloud">
              {technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="section container">
          <div className="section-intro">
            <p className="section-label">03 / Selected work</p>

            <p className="section-counter">
              Systems, applications and experiments
            </p>
          </div>

          <div className="work-heading">
            <h2>
              Built with purpose, <em>tested in practice.</em>
            </h2>

            <p>
              A selection of enterprise applications, automation
              workflows, Python systems, dashboards and technical
              experiments.
            </p>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article
                className={`project-card ${project.color}`}
                key={project.title}
              >
                <div className="project-card-top">
                  <span>{project.number}</span>
                  <small>{project.category}</small>
                </div>

                <div className="project-icon">
                  {project.number === "01" && <Workflow size={23} />}
                  {project.number === "02" && <ShieldCheck size={23} />}
                  {project.number === "03" && <Database size={23} />}
                  {project.number === "04" && <Sparkles size={23} />}
                  {project.number === "05" && <Play size={23} />}
                </div>

                <h3>{project.title}</h3>

                <p>{project.shortDescription}</p>

                <div className="project-tags">
                  {project.tools.slice(0, 4).map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>

                <button
                  className="project-view-button"
                  onClick={() => setSelectedProject(project)}
                >
                  View project details <ArrowUpRight size={16} />
                </button>
              </article>
            ))}
          </div>
        </section>

        <section id="journey" className="section container">
          <div className="section-intro">
            <p className="section-label">04 / Journey</p>

            <p className="section-counter">
              Experience, education and certifications
            </p>
          </div>

          <div className="journey-grid">
            <div>
              <h2>
                Learning by <em>building.</em>
              </h2>

              <div className="timeline">
                {experience.map((item) => (
                  <div className="timeline-item" key={item.role}>
                    <div className="timeline-date">{item.date}</div>

                    <div className="timeline-marker">
                      <span></span>
                    </div>

                    <div className="timeline-content">
                      <h3>{item.role}</h3>
                      <h4>{item.company}</h4>

                      <ul>
                        {item.details.map((detail) => (
                          <li key={detail}>{detail}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="journey-side">
              <div className="journey-block">
                <p className="panel-label">Education</p>

                {education.map((item) => (
                  <div className="education-item" key={item.title}>
                    <span>{item.year}</span>

                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.institute}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="journey-block">
                <p className="panel-label">Certifications</p>

                {certifications.map((item) => (
                  <div className="certification-item" key={item.title}>
                    <CheckCircle2 size={17} />

                    <div>
                      <h3>{item.title}</h3>
                      <span>{item.year}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section container contact-section">
          <div className="contact-card">
            <div>
              <p className="eyebrow">
                OPEN TO OPPORTUNITIES AND COLLABORATION
              </p>

              <h2>
                Let&apos;s build something{" "}
                <em>valuable.</em>
              </h2>

              <p className="contact-description">
                If you are working on business automation, CRM
                integration, dashboards, Python applications or a
                full-stack product, I would be happy to connect.
              </p>
            </div>

            <div className="contact-actions">
              <a
                className="primary-button"
                href={`mailto:${profile.email}?subject=Portfolio%20Discussion&body=Hello%20Kunal,%0A%0AI%20would%20like%20to%20discuss%20a%20project%20with%20you.`}
              >
                Contact Kunal <Mail size={17} />
              </a>

              <a
                className="contact-detail"
                href={`mailto:${profile.email}`}
              >
                <Mail size={16} />
                {profile.email}
              </a>

              <a
                className="contact-detail"
                href={`tel:${profile.phone}`}
              >
                <Terminal size={16} />
                +91 97171 98795
              </a>

              <a
                className="contact-detail"
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink size={16} />
                LinkedIn profile
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-content">
          <div>
            <p className="footer-name">KUNAL SINGH</p>
            <p>Software Developer · Automation · Data</p>
          </div>

          <p className="footer-location">
            <MapPin size={14} />
            {profile.location}
          </p>

          <div className="footer-links">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>

            <button onClick={() => scrollToSection("home")}>
              Back to top ↑
            </button>
          </div>
        </div>
      </footer>

      {selectedProject && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="project-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
            >
              <X size={22} />
            </button>

            <p className="section-label">
              {selectedProject.number} / {selectedProject.category}
            </p>

            <h2>{selectedProject.title}</h2>

            <p className="modal-description">
              {selectedProject.description}
            </p>

            <h3>Project scope</h3>

            <ul className="modal-list">
              {selectedProject.outcomes.map((outcome) => (
                <li key={outcome}>
                  <CheckCircle2 size={17} />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>

            <div className="modal-tools">
              {selectedProject.tools.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;