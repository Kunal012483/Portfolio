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
  FolderOpen,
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
    category: "CRM & DOCUMENT AUTOMATION",
    title: "Padula Multilogements / Multifamily — CRM, Website & Document Automation",
    icon: FolderOpen,
    shortDescription:
      "Website-to-CRM integration with automated WorkDrive folder creation and buyer/seller workflows for a real estate client.",
    description:
      "Delivered a client solution connecting the Padula website, Zoho CRM, Zoho WorkDrive and Zoho Flow. Website enquiries are captured automatically, deal records are created or updated in CRM, and every new deal gets its own organized document folder with controlled access.",
    outcomes: [
      "Integrated the client website with Zoho CRM using webhooks and automation",
      "Captured website enquiries and automatically created or updated CRM lead and deal records",
      "Configured Zoho CRM modules, related lists, permissions and workflows for buyer and seller processes",
      "Automated Zoho WorkDrive folder creation for every new deal",
      "Customized WorkDrive folder permissions for controlled document access",
      "Migrated existing documents into WorkDrive",
      "Updated buyer records to generate folders and created rental subfolders inside deal folders",
      "Implemented CRM-to-WorkDrive automation for deal-based folder creation, document organization and access management",
      "Fixed commission-type calculations and conditional field visibility",
      "Fixed NDA button functions and dispatch logic",
      "Corrected and improved KPI reports",
      "Optimized custom functions and workflows to reduce unnecessary workflow task usage"
    ],
    tools: [
      "Zoho CRM",
      "Zoho WorkDrive",
      "Zoho Flow",
      "Deluge",
      "Webhooks",
      "Custom Functions",
      "RBAC",
      "Data Migration"
    ],
    color: "blue"
  },
  {
    number: "02",
    category: "BUSINESS AUTOMATION",
    title: "Enterprise Vehicle Sales & Delivery Management System",
    icon: Workflow,
    shortDescription:
      "A complete sales-to-delivery operations system for automotive dealership workflows.",
    description:
      "Designed and developed an enterprise system covering lead assignment, quotation-to-finance conversion, document signing, invoicing, delivery operations and management reporting.",
    outcomes: [
      "Automated lead assignment across the sales process",
      "Automated quotation-to-finance conversion",
      "Automated e-signature dispatch with Zoho Sign",
      "Integrated Zoho Books for automated invoicing and payment synchronization",
      "Built a Zoho Creator delivery operations portal",
      "Created dashboard, driver assignment and delivery tracking modules",
      "Implemented digital checklist and vehicle inspection workflows",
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
    number: "03",
    category: "ZOHO AUTOMATION",
    title: "AutoFix Garage — Service Management Application",
    icon: ShieldCheck,
    shortDescription:
      "A role-based garage management application with CRM integration, Razorpay payments and a customer portal.",
    description:
      "Built a service management application with role-based interfaces, automated technician assignment, service request workflows, CRM-Creator data flows, Razorpay payments and customer portal features.",
    outcomes: [
      "Built separate Admin, Customer and Technician workflows",
      "Implemented Role-Based Access Control",
      "Automated technician assignment",
      "Created service request workflows",
      "Integrated CRM–Creator data flows",
      "Integrated Razorpay payments through REST APIs",
      "Built customer portal features",
      "Developed custom widgets and HTML snippet-based dashboard components",
      "Designed structured customer, technician and service data",
      "Improved reporting visibility for different user roles"
    ],
    tools: [
      "Zoho Creator",
      "Zoho CRM",
      "Deluge",
      "Razorpay",
      "REST API",
      "SQL",
      "HTML",
      "CSS",
      "RBAC",
      "Workflow Automation"
    ],
    color: "green"
  },
  {
    number: "04",
    category: "PYTHON & DATABASE",
    title: "Employee Management System",
    icon: Database,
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
    tools: ["Python", "SQL", "MySQL", "CRUD", "OOP", "Database Design"],
    color: "purple"
  },
  {
    number: "05",
    category: "COMPUTER VISION",
    title: "Real-Time Object Detector",
    icon: Sparkles,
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
    tools: ["Python", "OpenCV", "YOLO", "NumPy", "Computer Vision", "Image Processing"],
    color: "pink"
  },
  {
    number: "06",
    category: "PYTHON GAME DEVELOPMENT",
    title: "Space Shooter — 2D Arcade Game",
    icon: Play,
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
    tools: ["Python", "Pygame", "OOP", "Collision Detection", "Game Loop"],
    color: "orange"
  }
];

const skillGroups = [
  {
    title: "Zoho Ecosystem",
    icon: Workflow,
    description:
      "Production-focused business application development, CRM customization and workflow automation.",
    skills: [
      ["Zoho Creator", 92],
      ["Deluge Scripting", 90],
      ["Zoho CRM", 88],
      ["Zoho Flow", 82],
      ["Zoho WorkDrive", 82],
      ["Zoho Books", 78],
      ["Zoho Sign", 78],
      ["Zoho Analytics", 80]
    ],
    color: "orange"
  },
  {
    title: "Integrations & APIs",
    icon: Terminal,
    description:
      "REST APIs, webhooks, payment gateways and system-to-system automation.",
    skills: [
      ["REST API Integration", 88],
      ["Webhooks", 85],
      ["Razorpay Integration", 82],
      ["Custom Functions", 88],
      ["RBAC", 84],
      ["Data Migration", 80]
    ],
    color: "blue"
  },
  {
    title: "Python & Backend",
    icon: Code2,
    description:
      "Backend logic, automation scripts, CRUD systems and object-oriented programming.",
    skills: [
      ["Python", 88],
      ["CRUD Operations", 84],
      ["OOP", 80],
      ["SQL", 84],
      ["MySQL", 80],
      ["Workflow Logic", 90]
    ],
    color: "purple"
  },
  {
    title: "Frontend Development",
    icon: Layers3,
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
    color: "green"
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
      ["KPI Reporting", 82],
      ["Power BI", 65],
      ["Tableau", 62]
    ],
    color: "pink"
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
  "Webhooks",
  "Razorpay",
  "MySQL",
  "Zoho Creator",
  "Zoho CRM",
  "Zoho WorkDrive",
  "Zoho Flow",
  "Zoho Books",
  "Zoho Sign",
  "Zoho Analytics",
  "Git",
  "GitHub",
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
    date: "MARCH 2026 — PRESENT",
    role: "Software Developer — Zoho Development",
    company: "WeboApp Discovery · Greater Noida (Intern & Full-time)",
    details: [
      "Customized Zoho CRM modules, permissions, related lists, workflows and Deluge functions for buyer/seller processes, commission calculations and NDA dispatch",
      "Developed Deluge scripts and REST API integrations connecting Zoho CRM, Zoho Creator and Razorpay to automate business workflows and payment processing",
      "Automated service-request and technician-assignment workflows",
      "Developed Creator widgets, HTML snippets and customer portal features",
      "Built website-to-CRM and CRM-to-WorkDrive automations for client projects",
      "Optimized custom functions and workflow configurations to reduce unnecessary workflow task usage"
    ]
  },
  {
    date: "2026",
    role: "B.Tech — CSE (AI & ML)",
    company: "Dr. A.P.J. Abdul Kalam Technical University (AKTU)",
    details: [
      "Studied computer science, artificial intelligence and machine learning",
      "Built projects across Python, databases, APIs and application development",
      "Developed a foundation in data structures, software engineering and problem solving"
    ]
  }
];

const education = [
  {
    year: "2026",
    title: "B.Tech — CSE (AI & ML)",
    institute: "Dr. A.P.J. Abdul Kalam Technical University (AKTU)"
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
  { title: "AWS Academy Cloud Foundations", year: "2024" },
  { title: "Data Structures and Algorithms using C++", year: "2025" },
  { title: "Design to Deploy: A Full-Stack Web Journey", year: "2025" }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeSkillGroup, setActiveSkillGroup] = useState(0);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className="app">
      <nav className="navbar">
        <div className="container nav-content">
          <button className="brand" onClick={() => scrollToSection("home")}>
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
            <button onClick={() => scrollToSection("about")}>About</button>
            <button onClick={() => scrollToSection("expertise")}>Expertise</button>
            <button onClick={() => scrollToSection("work")}>Work</button>
            <button onClick={() => scrollToSection("journey")}>Journey</button>

            <button className="nav-cta" onClick={() => scrollToSection("contact")}>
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
              ZOHO DEVELOPER · AUTOMATION · INTEGRATIONS
            </p>

            <h1>
              Building the logic
              <br />
              behind <em>better work.</em>
            </h1>

            <p className="hero-description">
              I&apos;m Kunal Singh, a Zoho Developer who builds CRM
              customizations, Creator applications, workflow automations,
              REST API and Razorpay integrations, dashboards and Python
              applications for real client businesses.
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
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn <ExternalLink size={14} />
              </a>

              <a href={profile.github} target="_blank" rel="noopener noreferrer">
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
                  <span className="code-purple">class</span> Developer:
                </p>

                <p>&nbsp;&nbsp;focus = [</p>

                <p>
                  &nbsp;&nbsp;&nbsp;&nbsp;
                  <span className="code-orange">&quot;automation&quot;</span>,
                </p>

                <p>
                  &nbsp;&nbsp;&nbsp;&nbsp;
                  <span className="code-orange">&quot;integrations&quot;</span>,
                </p>

                <p>
                  &nbsp;&nbsp;&nbsp;&nbsp;
                  <span className="code-orange">&quot;impact&quot;</span>
                </p>

                <p>&nbsp;&nbsp;]</p>

                <p className="code-comment"># build systems that matter</p>
              </div>
            </div>

            <div className="floating-label floating-top">01 — CREATE</div>
            <div className="floating-label floating-bottom">● INTEGRATE</div>
          </div>
        </section>

        <section id="about" className="section container">
          <div className="section-intro">
            <p className="section-label">01 / About</p>
            <p className="section-counter">Zoho Developer · Greater Noida</p>
          </div>

          <div className="about-grid">
            <h2>
              I turn complex requirements into <em>usable systems.</em>
            </h2>

            <div className="about-copy">
              <p>
                I am a Zoho Developer with production experience in Zoho CRM
                customization, Zoho Creator application development, Deluge
                scripting, workflow automation and REST API integrations. My
                strength is connecting business requirements with clean
                technical execution.
              </p>

              <p>
                I have delivered client solutions covering WorkDrive document
                management, role-based access control, buyer/seller
                automation, website-to-CRM integrations and Razorpay payment
                integrations. Alongside Zoho, I build independent projects
                using Python, SQL, OpenCV and Pygame.
              </p>

              <div className="stat-grid">
                <div>
                  <strong>8+</strong>
                  <span>Zoho products and integrations</span>
                </div>

                <div>
                  <strong>6</strong>
                  <span>Featured projects</span>
                </div>

                <div>
                  <strong>3</strong>
                  <span>Client automation systems</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="expertise" className="section expertise-section">
          <div className="container">
            <div className="section-intro">
              <p className="section-label">02 / Expertise</p>
              <p className="section-counter">Tools, platforms and problem-solving</p>
            </div>

            <div className="expertise-header">
              <h2>
                A toolkit built for <em>real problems.</em>
              </h2>

              <p>
                A broad technical foundation across Zoho development,
                integrations, automation, analytics, testing and computer
                vision.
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

              <div className={`skill-panel ${skillGroups[activeSkillGroup].color}`}>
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
                          <p className="panel-label">Technical category</p>
                          <h3>{group.title}</h3>
                        </div>
                      </div>

                      <p className="skill-panel-description">{group.description}</p>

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
            <p className="section-counter">Systems, applications and experiments</p>
          </div>

          <div className="work-heading">
            <h2>
              Built with purpose, <em>tested in practice.</em>
            </h2>

            <p>
              A selection of client automation projects, enterprise
              applications, Python systems, dashboards and technical
              experiments.
            </p>
          </div>

          <div className="project-grid">
            {projects.map((project) => {
              const ProjectIcon = project.icon;

              return (
                <article
                  className={`project-card ${project.color}`}
                  key={project.title}
                >
                  <div className="project-card-top">
                    <span>{project.number}</span>
                    <small>{project.category}</small>
                  </div>

                  <div className="project-icon">
                    <ProjectIcon size={23} />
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
              );
            })}
          </div>
        </section>

        <section id="journey" className="section container">
          <div className="section-intro">
            <p className="section-label">04 / Journey</p>
            <p className="section-counter">Experience, education and certifications</p>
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
              <p className="eyebrow">OPEN TO OPPORTUNITIES AND COLLABORATION</p>

              <h2>
                Let&apos;s build something <em>valuable.</em>
              </h2>

              <p className="contact-description">
                If you are working on business automation, CRM integration,
                Zoho applications, dashboards, Python applications or a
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

              <a className="contact-detail" href={`mailto:${profile.email}`}>
                <Mail size={16} />
                {profile.email}
              </a>

              <a className="contact-detail" href={`tel:${profile.phone}`}>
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
            <p>Zoho Developer · Automation · Integrations</p>
          </div>

          <p className="footer-location">
            <MapPin size={14} />
            {profile.location}
          </p>

          <div className="footer-links">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>

            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>

            <button onClick={() => scrollToSection("home")}>Back to top ↑</button>
          </div>
        </div>
      </footer>

      {selectedProject && (
        <div className="modal-backdrop" onClick={() => setSelectedProject(null)}>
          <div className="project-modal" onClick={(event) => event.stopPropagation()}>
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

            <p className="modal-description">{selectedProject.description}</p>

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