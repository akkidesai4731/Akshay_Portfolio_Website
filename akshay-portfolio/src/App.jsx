import React, { useState } from "react";
import "./index.css";

const projects = [
  {
    number: "01",
    name: "E-Kart",
    type: "Electronics E-commerce",
    description:
      "A MERN-stack electronics shopping platform with product browsing, cart management, secure authentication and an administration dashboard.",
    features: [
      "Product & category management",
      "Cart and order workflows",
      "JWT authentication",
      "Razorpay integration",
      "Cloudinary uploads",
    ],
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "Razorpay"],
    link: "https://e-kartfrontend.vercel.app",
    label: "View live project",
  },
  {
    number: "02",
    name: "D’Tarang",
    type: "Jewellery E-commerce",
    description:
      "A full-stack jewellery shopping experience with customer accounts, category filtering, wishlist, cart and order management.",
    features: [
      "Customer authentication",
      "Product browsing & filtering",
      "Wishlist and cart",
      "Admin dashboard",
      "Cloudinary image uploads",
    ],
    stack: ["MongoDB", "Express.js", "React.js", "Node.js"],
    link: "https://jewellery-store-gray.vercel.app",
    label: "View live project",
  },
  {
    number: "03",
    name: "Restaurant Management Chatbot",
    type: "AI / Chatbot Concept",
    description:
      "A rule-based restaurant support chatbot concept designed to assist customers with reservations, menu queries and personalized recommendations.",
    features: [
      "Reservation handling concept",
      "Menu-related queries",
      "Personalized recommendations",
    ],
    stack: ["IBM SkillsBuild", "Chatbot", "AI-ML"],
    link: "https://skillsbuild.org/",
    label: "Explore IBM SkillsBuild",
  },
];

const skillGroups = [
  { title: "Programming", skills: ["JavaScript"] },
  {
    title: "Frontend",
    skills: [
      "React.js",
      "Next.js",
      "HTML5",
      "CSS3",
      "Bootstrap",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "CRUD Operations",
      "API Integration",
    ],
  },
  { title: "Databases", skills: ["MongoDB", "MySQL"] },
  {
    title: "Tools & Platforms",
    skills: [
      "Git",
      "GitHub",
      "Linux",
      "Postman",
      "npm",
      "GitHub Copilot",
      "Figma",
      "AWS",
      "Cloudinary",
      "Vite",
    ],
  },
  {
    title: "Core Concepts",
    skills: [
      "JWT Authentication",
      "RBAC",
      "JSON",
      "MVC Architecture",
      "Responsive Design",
      "Agile Methodologies",
    ],
  },
];

const experience = [
  {
    role: "Full Stack Developer Intern / Training",
    company: "SpeedUp Infotech",
    duration: "6 months",
    points: [
      "Gained hands-on experience with MongoDB, Express.js, React.js and Node.js.",
      "Worked on responsive web application development, REST APIs, CRUD operations and frontend-backend integration.",
    ],
  },
  {
    role: "Web Development Intern",
    company: "CodeSoft",
    duration: "1 month",
    points: [
      "Created a restaurant landing page as part of web development internship work.",
    ],
  },
  {
    role: "AI-ML Intern",
    company: "IBM SkillsBuild",
    duration: "1 month",
    points: ["Built a rule-based chatbot for a restaurant management system."],
  },
];

const education = [
  {
    degree: "B.E. – Electronics and Telecommunication Engineering",
    school: "Finolex Academy of Management and Technology, Ratnagiri",
    detail: "2021–2025 · CGPA: 7.99",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    school: "RSB Junior College, Sawantwadi",
    detail: "2020–2021 · 82.17%",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    school: "Divya Joyti English Medium School, Banda",
    detail: "2018–2019 · 83.40%",
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  const navItems = [
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Experience", "#experience"],
    ["Education", "#education"],
    ["Contact", "#contact"],
  ];

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}>
          AK<span>.</span>
        </a>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navItems.map(([label, href]) => (
            <a key={label} href={href} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Let’s talk <span>↗</span>
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability">
              <span className="status-dot" /> FULL STACK DEVELOPER
            </div>
            <p className="hero-intro">Hello, I'm</p>
            <h1>
              Akshay Mahadev <span>Desai.</span>
            </h1>
            <h2>I build thoughtful digital experiences.</h2>
            <p className="hero-description">
              Full Stack Developer focused on building responsive web
              applications, practical REST APIs and e-commerce experiences with
              the MERN stack.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <span>↗</span>
              </a>
              <a className="button button-outline" href="/resume.pdf" download>
                Download resume <span>↓</span>
              </a>
            </div>
            <div className="hero-socials">
              <a
                href="https://github.com/akkidesai4731"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>
              <a
                href="https://linkedin.com/in/akshay-desai-b256581b5"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
              <a href="mailto:akkidesai4731@gmail.com">Email ↗</a>
            </div>
          </div>
          <div className="hero-art" aria-label="Developer portfolio graphic">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="code-window">
              <div className="window-top">
                <span />
                <span />
                <span />
                <small>developer.js</small>
              </div>
              <div className="code-lines">
                <p>
                  <i>01</i> <b>const</b> developer = {"{"}
                </p>
                <p>
                  <i>02</i> &nbsp; name: <em>"Akshay Desai"</em>,
                </p>
                <p>
                  <i>03</i> &nbsp; role: <em>"Full Stack Developer"</em>,
                </p>
                <p>
                  <i>04</i> &nbsp; stack: [<em>"React"</em>, <em>"Node"</em>],
                </p>
                <p>
                  <i>05</i> &nbsp; passion: <em>"Building"</em>
                </p>
                <p>
                  <i>06</i> {"}"};
                </p>
                <p className="code-comment">
                  // Turning ideas into applications.
                </p>
                <p>
                  <i>07</i> <b>console</b>.log(developer);
                  <span className="cursor">▌</span>
                </p>
              </div>
            </div>
            <div className="floating-tag tag-react">⚛ React.js</div>
            <div className="floating-tag tag-node">⬡ Node.js</div>
            <div className="hero-orb">
              <span>AD</span>
            </div>
          </div>
          <a className="scroll-cue" href="#about">
            <span /> Scroll to explore
          </a>
        </section>

        <section className="section-wrap section-block" id="about">
          <SectionHeading eyebrow="01 / ABOUT ME" title="A little about me." />
          <div className="about-grid">
            <div className="about-mark">
              A<span>.</span>D
            </div>
            <div className="about-content">
              <h3>Building useful products, one feature at a time.</h3>
              <p>
                I'm a Full Stack Developer with hands-on experience building web
                applications using JavaScript, React.js, Node.js, Express.js and
                MongoDB. I enjoy creating responsive user interfaces, developing
                REST APIs and working on end-to-end application features.
              </p>
              <p>
                My project experience includes e-commerce platforms with product
                and order management, authentication, admin dashboards and
                payment integration. I bring an engineering background and a
                practical, problem-solving approach to software development.
              </p>
              <div className="about-facts">
                <div>
                  <strong>03</strong>
                  <span>Internship experiences</span>
                </div>
                <div>
                  <strong>03</strong>
                  <span>Featured projects</span>
                </div>
                <div>
                  <strong>2025</strong>
                  <span>Engineering graduate</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-wrap section-block" id="skills">
          <SectionHeading
            eyebrow="02 / TOOLKIT"
            title="Technologies I work with."
            description="A practical toolkit for building and connecting modern web applications."
          />
          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <article className="skill-card" key={group.title}>
                <div className="skill-card-top">
                  <span>0{index + 1}</span>
                  <span>✳</span>
                </div>
                <h3>{group.title}</h3>
                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap section-block" id="projects">
          <SectionHeading
            eyebrow="03 / SELECTED WORK"
            title="Projects I've built."
            description="A selection of application work and concepts from my development journey."
          />
          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-visual">
                  <span className="project-number">
                    {project.number} / PROJECT
                  </span>
                  <div className="project-symbol">
                    {project.number === "01"
                      ? "▣"
                      : project.number === "02"
                        ? "◇"
                        : "✳"}
                  </div>
                  <span className="project-type">{project.type}</span>
                </div>
                <div className="project-body">
                  <div className="project-title-row">
                    <h3>{project.name}</h3>
                    <span>↗</span>
                  </div>
                  <p>{project.description}</p>
                  <div className="project-features">
                    {project.features.map((feature) => (
                      <span key={feature}>✓ {feature}</span>
                    ))}
                  </div>
                  <div className="project-stack">
                    {project.stack.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                  <a
                    className="project-link"
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {project.label} <span>↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap section-block" id="experience">
          <SectionHeading
            eyebrow="04 / EXPERIENCE"
            title="Where I've learned and grown."
          />
          <div className="timeline">
            {experience.map((item, index) => (
              <article className="timeline-item" key={item.company}>
                <div className="timeline-marker">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div className="timeline-content">
                  <div className="timeline-meta">
                    <span>{item.duration}</span>
                    <span>INTERNSHIP</span>
                  </div>
                  <h3>{item.role}</h3>
                  <h4>{item.company}</h4>
                  <ul>
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap section-block" id="education">
          <SectionHeading
            eyebrow="05 / EDUCATION"
            title="My academic background."
          />
          <div className="education-list">
            {education.map((item, index) => (
              <article className="education-item" key={item.degree}>
                <span className="education-index">0{index + 1}</span>
                <div>
                  <h3>{item.degree}</h3>
                  <p>{item.school}</p>
                  <span>{item.detail}</span>
                </div>
                <span className="education-arrow">↗</span>
              </article>
            ))}
          </div>
          <div className="recognition">
            <div>
              <span className="eyebrow">CERTIFICATIONS & ACHIEVEMENTS</span>
              <h3>Curiosity backed by action.</h3>
            </div>
            <ul>
              <li>MERN Stack Web Development – SpeedUp Infotech</li>
              <li>Complete Web Development Bootcamp – Angela Yu (Udemy)</li>
              <li>
                Secured 1st rank in the EXTC Department project competition.
              </li>
              <li>
                Participated in the national hackathon conducted by Gharda
                Institute of Technology.
              </li>
            </ul>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <span className="eyebrow">06 / GET IN TOUCH</span>
            <h2>
              Have a project or opportunity
              <br />
              in mind? <span>Let's connect.</span>
            </h2>
            <p>
              I'm open to connecting about Full Stack Developer and web
              development opportunities.
            </p>
            <a
              className="button button-primary"
              href="mailto:akkidesai4731@gmail.com"
            >
              Send me an email <span>↗</span>
            </a>
            <div className="contact-details">
              <a href="mailto:akkidesai4731@gmail.com">
                akkidesai4731@gmail.com
              </a>
              <a href="tel:+918411843550">+91 8411843550</a>
              <span>Dombivli, Maharashtra, India</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home">
          AK<span>.</span>
        </a>
        <p>
          Designed & built by Akshay Mahadev Desai · ©{" "}
          {new Date().getFullYear()}
        </p>
        <div>
          <a
            href="https://github.com/akkidesai4731"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
          <a
            href="https://linkedin.com/in/akshay-desai-b256581b5"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
