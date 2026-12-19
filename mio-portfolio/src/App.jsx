import { useEffect, useState } from "react";

const NAV_LINKS = [
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact Me" },
];

const PHRASES = ["Hello World!"];

const DEVICON_BASE =
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

const ASSEMBLY_ICON = (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="6" y="6" width="12" height="12" rx="2" />
    <rect x="9.5" y="9.5" width="5" height="5" />
    <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
  </svg>
);

const SQL_ICON = (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <ellipse cx="12" cy="5" rx="8" ry="3" />
    <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
    <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
  </svg>
);

const SKILL_GROUPS = [
  {
    title: "Languages",
    items: [
      {
        name: "Python",
        code: "Py",
        color: "#3776ab",
        icon: `${DEVICON_BASE}/python/python-original.svg`,
      },
        {
        name: "Java",
        code: "J",
        color: "#3776ab",
        icon: `${DEVICON_BASE}/java/java-original.svg`,
      },
        {
        name: "Bash",
        code: "Bh",
        color: "#3776ab",
        icon: `${DEVICON_BASE}/bash/bash-original.svg`,
      },
       {
        name: "HTML5",
        code: "HM5",
        color: "#3776ab",
        icon: `${DEVICON_BASE}/html5/html5-original.svg`,
      },
       {
        name: "CSS3",
        code: "CS3",
        color: "#3776ab",
        icon: `${DEVICON_BASE}/css3/css3-original.svg`,
      },
      {
        name: "JavaScript",
        code: "JS",
        color: "#e6c200",
        darkText: true,
        icon: `${DEVICON_BASE}/javascript/javascript-original.svg`,
      },
      {
        name: "C",
        code: "C",
        color: "#00599c",
        icon: `${DEVICON_BASE}/c/c-original.svg`,
      },
      {
        name: "Assembly",
        code: "AS",
        color: "#654ff0",
        svg: ASSEMBLY_ICON,
      },
      {
        name: "SQL",
        code: "SQL",
        color: "#00758f",
        svg: SQL_ICON,
      },
    ],
  },
  {
    title: "Backend e API",
    items: [
      {
        name: "FastAPI",
        code: "FA",
        color: "#009688",
        icon: `${DEVICON_BASE}/fastapi/fastapi-original.svg`,
      },
      {
        name: "Flask",
        code: "Fsk",
        color: "#001",
        icon: `${DEVICON_BASE}/flask/flask-original.svg`,
      },
      {
        name: "Swagger",
        code: "Sw",
        color: "rgb(6, 241, 6)",
        icon: `${DEVICON_BASE}/swagger/swagger-original.svg`,
      },
    ],
  },
  {
    title: "Database",
    items: [
      {
        name: "PostgreSQL",
        code: "PG",
        color: "#336791",
        icon: `${DEVICON_BASE}/postgresql/postgresql-original.svg`,
      },
      {
        name: "MySQL",
        code: "My",
        color: "#00758f",
        icon: `${DEVICON_BASE}/mysql/mysql-original.svg`,
      },
      {
        name: "SQLite",
        code: "SL",
        color: "#0f80cc",
        icon: `${DEVICON_BASE}/sqlite/sqlite-original.svg`,
      },
      {
        name: "MongoDB",
        code: "Mg",
        color: "#47a248",
        icon: `${DEVICON_BASE}/mongodb/mongodb-original.svg`,
      },
    ],
  },
  {
    title: "AI, Data Science and Tools",
    items: [
      {
        name: "Pandas",
        code: "Pd",
        color: "#150458",
        icon: `${DEVICON_BASE}/pandas/pandas-original.svg`,
      },
      
      {
        name: "Docker",
        code: "Dk",
        color: "#2496ed",
        icon: `${DEVICON_BASE}/docker/docker-original.svg`,
      },
      {
        name: "Git",
        code: "Gt",
        color: "#f05032",
        icon: `${DEVICON_BASE}/git/git-original.svg`,
      },
       {
        name: "Gitlab",
        code: "Gtlab",
        color: "#f05032",
        icon: `${DEVICON_BASE}/gitlab/gitlab-original.svg`,
      },
      {
        name: "Github",
        code: "Gth",
        color: "#141414",
        icon: `${DEVICON_BASE}/github/github-original.svg`,
      },
    ],
  },
];

const PROJECTS = [
  {
    title: "Nome Progetto 1",
    description:
      "Breve descrizione del problema che risolve, dell'architettura scelta o del risultato ottenuto.",
    tags: ["Python", "FastAPI", "PostgreSQL"],
    links: [
      { label: "Codice →", href: "https://github.com/tuo-username/progetto-1" },
      { label: "Demo →", href: "https://progetto-1.example.com" },
    ],
  },
  {
    title: "Nome Progetto 2",
    description:
      "Applicazione web o CLI sviluppata per sperimentare con protocolli ad alte prestazioni.",
    tags: ["TypeScript", "gRPC", "Docker"],
    links: [
      { label: "Codice →", href: "https://github.com/tuo-username/progetto-2" },
    ],
  },
  {
    title: "Nome Progetto 3",
    description:
      "Pipeline di analisi dati o esperimento di machine learning documentato passo per passo.",
    tags: ["PyTorch", "Pandas", "SQLite"],
    links: [
      { label: "Codice →", href: "https://github.com/tuo-username/progetto-3" },
    ],
  },
];

function SkillIcon({ skill }) {
  const [failed, setFailed] = useState(false);

  if (skill.svg) {
    return (
      <span
        className="skill-icon"
        style={{ "--badge": skill.color }}
        aria-hidden="true"
      >
        {skill.svg}
      </span>
    );
  }

  if (skill.icon && !failed) {
    return (
      <span
        className="skill-icon skill-icon--img"
        style={{ "--badge": skill.iconBg || "#f4f6f8" }}
        aria-hidden="true"
      >
        <img
          src={skill.icon}
          alt=""
          width="22"
          height="22"
          loading="lazy"
          onError={() => setFailed(true)}
        />
      </span>
    );
  }

  return (
    <span
      className="skill-icon"
      style={{
        "--badge": skill.color,
        color: skill.darkText ? "#111" : undefined,
      }}
      aria-hidden="true"
    >
      {skill.code}
    </span>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [typedText, setTypedText] = useState(PHRASES[0]);
  const currentYear = new Date().getFullYear();

  // Sezione attiva nella barra di navigazione
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const sections = document.querySelectorAll("main section[id]");
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          setActiveSection(entry.target.getAttribute("id") || "");
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Effetto typewriter nel titolo Hero
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let phraseIndex = 0;
    let charIndex = PHRASES[0].length;
    let isDeleting = true;
    let timeoutId;

    const tick = () => {
      const current = PHRASES[phraseIndex];

      if (isDeleting) {
        charIndex -= 1;
        setTypedText(current.slice(0, charIndex));

        if (charIndex === 0) {
          isDeleting = false;
          phraseIndex = (phraseIndex + 1) % PHRASES.length;
          timeoutId = setTimeout(tick, 400);
          return;
        }
        timeoutId = setTimeout(tick, 45);
      } else {
        charIndex += 1;
        setTypedText(current.slice(0, charIndex));

        if (charIndex === current.length) {
          isDeleting = true;
          timeoutId = setTimeout(tick, 1800);
          return;
        }
        timeoutId = setTimeout(tick, 85);
      }
    };

    timeoutId = setTimeout(tick, 1800);
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <>
      <header className="site-header">
        <div className="nav-wrap">
          <a className="brand" href="#top" aria-label="Torna in alto">
            <span className="brand-dot" aria-hidden="true" />
            <span>sgarlata.dev</span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label="Apri menu"
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            ☰
          </button>

          <nav
            id="main-nav"
            className={`main-nav ${menuOpen ? "open" : ""}`}
            aria-label="Navigazione principale"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={activeSection === link.id ? "active" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        {/* HERO */}
        {/* HERO */}
        <section className="hero">
          <div className="hero-content">
            <p className="eyebrow">Personal Portfolio</p>
            <h1 className="hero-title">
              <span id="typewriter">{typedText}</span>
              <span className="cursor" aria-hidden="true">|</span>
            </h1>
            <p className="hero-lead">
              Hi, I&apos;m Giovanni Sgarlata, a Master&apos;s student in Computer
              Engineering holding a Bachelor&apos;s degree from Politecnico di
              Torino. I enjoy turning ideas into real projects and picking up new
              tools every day. Explore some of my work below, and feel free to get
              in touch if you want to collaborate or simply chat.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#projects">
                See Projects
              </a>
              <a
                className="btn btn-secondary"
                href="https://github.com/tuo-username"
                target="_blank"
                rel="noopener noreferrer"
              >
                See CV
              </a>
            </div>
          </div>

          <div className="hero-media">
            <img
              className="hero-photo"
              src={`${import.meta.env.BASE_URL}foto_hero.jpg`}
              alt="Giovanni Sgarlata"
            />
          </div>
        </section>

        {/* COMPETENZE */}
        <section id="skills" className="section">
          <div className="section-head">
            <h2>Skills</h2>
            <p className="section-sub">Languages, framework</p>
          </div>

          {SKILL_GROUPS.map((group) => (
            <div className="skill-group" key={group.title}>
              <h3>{group.title}</h3>
              <div className="skill-grid">
                {group.items.map((skill) => (
                  <div className="skill-card" key={skill.name}>
                    <SkillIcon skill={skill} />
                    <span className="skill-name">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* PROGETTI */}
        <section id="projects" className="section">
          <div className="section-head">
            <h2>Projects</h2>
            <p className="section-sub">
              A selection of recent works and projects developed during my time
              at the Politecnico di Torino
            </p>
          </div>

          <div className="card-grid">
            {PROJECTS.map((project) => (
              <article className="project-card" key={project.title}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className="tag-list">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <div className="card-links">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CONTATTI */}
        <section id="contact" className="section contact-box">
          <h2>Contacts</h2>
          <p>You want to collaborate with me?</p>
          <div className="contact-links">
            <a className="btn btn-primary" href="mailto:nome@esempio.it">
              Email
            </a>
           
            <a
              className="btn btn-secondary"
              href="https://linkedin.com/in/tuo-username"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>
          © <span id="year">{currentYear}</span> Sgarlata Giovanni — Published
          on GitHub Pages.
        </p>
      </footer>
    </>
  );
}