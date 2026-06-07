"use client";

import {
  motion,
  useScroll,
  useSpring,
  useReducedMotion,
  useMotionValueEvent,
  AnimatePresence,
} from "framer-motion";
import { useState, useEffect, type CSSProperties } from "react";
import { experiences, projects } from "@/data/content";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { TiltCard } from "@/components/ui/TiltCard";
import { AmbientBackground } from "@/components/ui/AmbientBackground";
import { MagneticLink } from "@/components/ui/MagneticLink";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import { useSectionSpy } from "@/hooks/useSectionSpy";

const ease = [0.22, 1, 0.36, 1] as const;

const inView = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-12% 0px" },
  transition: { duration: 0.6, ease },
};

const skillsBento = [
  {
    key: "lang",
    icon: "💻",
    title: "Languages",
    color: "var(--accent)",
    bg: "rgba(148,133,255,0.14)",
    tags: ["Java", "TypeScript", "JavaScript", "Python", "SQL", "HTML/CSS"],
    layout: "wide" as const,
  },
  {
    key: "backend",
    icon: "⚙️",
    title: "Backend Frameworks",
    color: "var(--accent2)",
    bg: "rgba(79,216,190,0.12)",
    tags: [
      "Spring Boot",
      "Spring MVC",
      "Spring Security",
      "Node.js",
      "Express.js",
      "REST APIs",
      "Microservices",
    ],
  },
  {
    key: "frontend",
    icon: "🖼️",
    title: "Frontend Frameworks",
    color: "var(--accent3)",
    bg: "rgba(255,155,110,0.12)",
    tags: [
      "React.js",
      "Angular",
      "Next.js",
      "React Native",
      "Expo",
      "Tailwind CSS",
      "Zustand",
    ],
  },
  {
    key: "db",
    icon: "🗄️",
    title: "Databases",
    color: "var(--accent)",
    bg: "rgba(148,133,255,0.12)",
    tags: ["MySQL", "PostgreSQL", "MongoDB", "Redis", "Cassandra", "Elasticsearch"],
  },
  {
    key: "cloud",
    icon: "☁️",
    title: "DevOps & Cloud",
    color: "var(--accent2)",
    bg: "rgba(79,216,190,0.1)",
    tags: ["Docker", "AWS", "Git", "GitHub", "Bitbucket", "Firebase", "Supabase", "Vercel", "Netlify", "Render"],
  },
  {
    key: "tools",
    icon: "🛠️",
    title: "Tools & Platforms",
    color: "var(--accent3)",
    bg: "rgba(255,155,110,0.1)",
    tags: ["Kafka", "gRPC", "Datadog", "Postman", "Swagger/OpenAPI", "JUnit 5", "Mockito", "JaCoCo", "Jira", "Figma"],
  },
  {
    key: "concepts",
    icon: "🧠",
    title: "Concepts",
    color: "var(--accent)",
    bg: "rgba(148,133,255,0.1)",
    tags: ["Data Structures & Algorithms", "System Design", "OOP", "SOLID Principles", "Agile/Scrum", "CI/CD", "TDD"],
    layout: "full" as const,
  },
];

const achievements = [
  {
    emoji: "🏆",
    title: "AIR 83 — Amazon ML Challenge 2024",
    body: "Secured All India Rank 83 out of 70,000+ participants in Amazon's prestigious machine learning competition.",
  },
  {
    emoji: "💡",
    title: "DSA Problem Solver",
    body: "Active problem solver on LeetCode and GeeksforGeeks; completed Striver's A2Z DSA Sheet covering 400+ problems.",
  },
  {
    emoji: "🎓",
    title: "Executive Member — GFG Club",
    body: "Executive member of the GeeksforGeeks Club at Chitkara University; coordinated technical workshops and coding events.",
  },
  {
    emoji: "⚙️",
    title: "BAJA SAE Volunteer",
    body: "Coordinated with multiple teams and judges, managed evaluation scheduling, and contributed to successful execution of a large-scale technical competition.",
  },
];

const marqueeItems = [
  "Spring Boot",
  "Next.js",
  "React",
  "TypeScript",
  "Java",
  "Kafka",
  "Redis",
  "gRPC",
  "Docker",
  "AWS",
  "Microservices",
  "Elasticsearch",
  "Datadog",
  "React Native",
  "PostgreSQL",
];

const SECTION_SPY_IDS = [
  "skills",
  "experience",
  "projects",
  "contact",
] as const;

const nav = [
  { id: "skills", href: "#skills", label: "Skills" },
  { id: "experience", href: "#experience", label: "Experience" },
  { id: "projects", href: "#projects", label: "Projects" },
  { id: "contact", href: "#contact", label: "Contact" },
] as const;


function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      width="17"
      height="17"
      aria-hidden
    >
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      width="17"
      height="17"
      aria-hidden
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      width="14"
      height="14"
      aria-hidden
    >
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

const iconTint = {
  teal: "rgba(79,216,190,0.14)",
  orange: "rgba(255,155,110,0.14)",
  violet: "rgba(148,133,255,0.14)",
} as const;

function SplitName({ text, className }: { text: string; className?: string }) {
  const reduce = useReducedMotion();
  const words = text.split(" ");

  if (reduce) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={className}>
      {words.map((word, wi) => (
        <span key={word + wi} className="split-word">
          {word.split("").map((ch, ci) => (
            <motion.span
              key={`${wi}-${ci}-${ch}`}
              className="split-char"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.42 + wi * 0.06 + ci * 0.025,
                duration: 0.5,
                ease,
              }}
            >
              {ch}
            </motion.span>
          ))}
          {wi < words.length - 1 ? "\u00A0" : null}
        </span>
      ))}
    </span>
  );
}

export default function Portfolio() {
  const [navSolid, setNavSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const activeSection = useSectionSpy(SECTION_SPY_IDS);
  const { scrollYProgress, scrollY } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, "change", (y) => {
    setNavSolid(y > 32);
  });

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(null), 2200);
    return () => clearTimeout(t);
  }, [copied]);

  const copyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(label);
    } catch {
      setCopied("Could not copy — try manually");
    }
  };

  const heroEase = reduce ? { duration: 0.25 } : { duration: 0.65, ease };

  const sortedProjects = [...projects].sort(
    (a, b) => Number(!!b.featured) - Number(!!a.featured),
  );

  return (
    <>
      <AmbientBackground />
      <div className="page-stack">
      <a href="#skills" className="skip-link">
        Skip to content
      </a>
      <motion.div
        className="scroll-progress"
        style={{ scaleX }}
        aria-hidden
      />

      <div className="noise" aria-hidden />

      <motion.nav
        className={`nav-site${navSolid ? " nav-site--solid" : ""}`}
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease }}
      >
        <div className="nav-inner">
          <a href="#top" className="nav-logo">
            JKG
          </a>
          <div className="nav-links">
            {nav.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`nav-pill${activeSection === l.id ? " nav-pill--active" : ""}`}
                aria-current={activeSection === l.id ? "page" : undefined}
              >
                {l.label}
              </a>
            ))}
          </div>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            className="nav-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setMenuOpen(false)}
          >
            {nav.map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                className={`nav-drawer-link${activeSection === l.id ? " nav-drawer-link--active" : ""}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ delay: 0.05 * i, ease }}
                onClick={() => setMenuOpen(false)}
                aria-current={activeSection === l.id ? "page" : undefined}
              >
                {l.label}
              </motion.a>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>

      <header className="hero-v2" id="top">
        <div className="hero-bg" aria-hidden>
          <div className="hero-grid-lines" />
          <div className="aurora-blob" />
          <div className="aurora-blob" />
          <div className="aurora-blob" />
        </div>

        <div className="hero-inner">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={heroEase}
            className="hero-kicker"
          >
            <span className="hero-kicker-dot" />
            Open to opportunities
          </motion.div>

          <h1 className="hero-title">
            <motion.span
              className="hero-line"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...heroEase, delay: reduce ? 0 : 0.08 }}
            >
              Hi, I&apos;m
            </motion.span>
            <span className="hero-line name-gradient">
              <SplitName text="Jai Kumar Goel" />
            </span>
          </h1>

          <motion.p
            className="hero-lead"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...heroEase, delay: reduce ? 0 : 0.2 }}
          >
            Full-stack software developer & CS undergrad at Chitkara University.
            Building scalable microservices, performant backends, and seamless UIs.
          </motion.p>

          <motion.div
            className="hero-cta-row"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...heroEase, delay: reduce ? 0 : 0.32 }}
          >
            <MagneticLink
              href="mailto:jaigoel1201@gmail.com"
              className="btn-glow"
            >
              <MailIcon />
              Get in touch
            </MagneticLink>
            <MagneticLink href="#projects" className="btn-outline">
              View projects
              <ArrowRightIcon />
            </MagneticLink>
          </motion.div>

          <motion.div
            className="hero-stats-v2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...heroEase, delay: reduce ? 0 : 0.42 }}
          >
            <a
              href="#education"
              className="stat-block stat-block--link"
              title="Jump to education"
            >
              <div className="stat-block-val">8.9</div>
              <div className="stat-block-lbl">CGPA</div>
            </a>
            <a
              href="#achievements"
              className="stat-block stat-block--link"
              title="Jump to achievements"
            >
              <div className="stat-block-val">AIR 83</div>
              <div className="stat-block-lbl">Amazon ML</div>
            </a>
            <a
              href="#projects"
              className="stat-block stat-block--link"
              title="Jump to projects"
            >
              <div className="stat-block-val">4+</div>
              <div className="stat-block-lbl">Projects</div>
            </a>
          </motion.div>

          <motion.div
            className="marquee-wrap"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: reduce ? 0 : 0.55, duration: 0.6 }}
          >
            <div className="marquee-track" aria-hidden>
            {[...marqueeItems, ...marqueeItems].map((t, i) => (
                <span key={`${t}-${i}`} className="marquee-item">
                  <strong>·</strong> {t}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.button
            type="button"
            className="hero-scroll-hint"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: reduce ? 0 : 0.62, duration: 0.5 }}
            whileHover={reduce ? undefined : { scale: 1.02 }}
            onClick={() =>
              document
                .getElementById("skills")
                ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" })
            }
          >
            <span>Explore portfolio</span>
            <span aria-hidden>↓</span>
            <kbd>Scroll</kbd>
          </motion.button>
        </div>
      </header>

      <section className="section-block section-block--tint" id="skills">
        <div className="shell">
          <div className="section-head">
            <div className="section-meta">
              <span className="section-index">01</span>
              <div>
                <motion.p className="section-tag" {...inView}>
                  Stack
                </motion.p>
                <motion.h2 className="section-title" {...inView}>
                  Skills & tools
                </motion.h2>
              </div>
            </div>
            <motion.p className="section-lead" {...inView}>
              From JVM services to reactive frontends and ML pipelines — I ship
              end-to-end.
            </motion.p>
          </div>

          <div className="bento-custom">
            {skillsBento.map((card, i) => {
              const wide = card.layout === "wide";
              const full = card.layout === "full";
              const gridStyle: CSSProperties = full
                ? { gridColumn: "1 / -1" }
                : wide
                  ? { gridColumn: "1", gridRow: "1 / span 2" }
                  : {};

              return (
                <SpotlightCard
                  key={card.key}
                  className={`bento-cell${wide ? " bento-cell--wide" : ""}`}
                  style={gridStyle}
                >
                  <motion.div
                    {...inView}
                    transition={{
                      ...inView.transition,
                      delay: reduce ? 0 : i * 0.04,
                    }}
                    whileHover={reduce ? undefined : { y: -3 }}
                    style={{ height: "100%" }}
                  >
                    <div
                      className="bento-icon"
                      style={{ background: card.bg }}
                    >
                      {card.icon}
                    </div>
                    <h4 style={{ color: card.color }}>{card.title}</h4>
                    <div className="bento-tags">
                      {card.tags.map((t) => (
                        <span key={t} className="bento-tag">
                          {t}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-block" id="experience">
        <div className="shell">
          <div className="section-head">
            <div className="section-meta">
              <span className="section-index">02</span>
              <div>
                <motion.p className="section-tag" {...inView}>
                  Experience
                </motion.p>
                <motion.h2 className="section-title" {...inView}>
                  Where I&apos;ve built
                </motion.h2>
              </div>
            </div>
            <motion.p className="section-lead" {...inView}>
              Production backends for enterprise financial products, microservices
              architecture, and full-stack development.
            </motion.p>
          </div>

          <div className="exp-list">
            {experiences.map((exp, idx) => (
              <motion.div
                key={exp.company}
                className="exp-card-v2"
                {...inView}
                transition={{
                  ...inView.transition,
                  delay: reduce ? 0 : idx * 0.08,
                }}
                whileHover={
                  reduce
                    ? undefined
                    : {
                        borderColor: "rgba(148,133,255,0.35)",
                        y: -2,
                      }
                }
              >
                <div className="exp-date-v2">{exp.date}</div>
                <div>
                  <div className="exp-role-v2">{exp.role}</div>
                  <div className="exp-co-v2">{exp.company}</div>
                  {exp.summary ? (
                    <p className="exp-sum">{exp.summary}</p>
                  ) : null}
                  <ul className="exp-bullets-v2">
                    {exp.bullets.map((b, bi) => (
                      <li key={bi}>{b}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block section-block--tint" id="projects">
        <div className="shell">
          <div className="section-head">
            <div className="section-meta">
              <span className="section-index">03</span>
              <div>
                <motion.p className="section-tag" {...inView}>
                  Selected work
                </motion.p>
                <motion.h2 className="section-title" {...inView}>
                  Projects
                </motion.h2>
              </div>
            </div>
            <motion.p className="section-lead" {...inView}>
              Distributed systems, ed-tech platforms, biometric security, and
              real-time collaboration — built to ship.
            </motion.p>
          </div>

          <div className="projects-grid-v2">
            {sortedProjects.map((p, i) => (
              <TiltCard
                key={p.title}
                className={p.featured ? "tilt-wrap--feature" : undefined}
              >
                <motion.article
                  className={`project-tile${p.featured ? " project-tile--feature" : ""}`}
                  {...inView}
                  transition={{
                    ...inView.transition,
                    delay: reduce ? 0 : i * 0.06,
                  }}
                >
                  <div className="project-num-v2">{p.num}</div>
                  <div
                    className="project-icon-v2"
                    style={{ background: iconTint[p.iconTint] }}
                  >
                    {p.icon}
                  </div>
                  <h3>{p.title}</h3>
                  <p className="project-desc-v2">{p.description}</p>
                  <div className="project-techs-v2">
                    {p.tech.map((t) => (
                      <span key={t} className="project-tech-v2">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="project-links-v2">
                    {p.links.repo ? (
                      <a
                        href={p.links.repo}
                        className="project-link-v2"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalIcon />
                        Source
                      </a>
                    ) : null}
                    {p.links.live ? (
                      <a
                        href={p.links.live}
                        className="project-link-v2 project-link-v2--primary"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalIcon />
                        Live app
                      </a>
                    ) : null}
                  </div>
                </motion.article>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block" id="achievements">
        <div className="shell">
          <div className="section-head">
            <div className="section-meta">
              <span className="section-index">04</span>
              <div>
                <motion.p className="section-tag" {...inView}>
                  Highlights
                </motion.p>
                <motion.h2 className="section-title" {...inView}>
                  Achievements
                </motion.h2>
              </div>
            </div>
            <motion.p className="section-lead" {...inView}>
              Competitions, campus leadership, and consistent DSA practice.
            </motion.p>
          </div>

          <div className="ach-grid-v2">
            {achievements.map((a, i) => (
              <motion.div
                key={a.title}
                className="ach-card-v2"
                {...inView}
                transition={{
                  ...inView.transition,
                  delay: reduce ? 0 : i * 0.05,
                }}
                whileHover={reduce ? undefined : { y: -4 }}
              >
                <div className="ach-emoji-v2">{a.emoji}</div>
                <strong>{a.title}</strong>
                <p>{a.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block section-block--tint" id="education">
        <div className="shell">
          <div className="section-head">
            <div className="section-meta">
              <span className="section-index">05</span>
              <div>
                <motion.p className="section-tag" {...inView}>
                  Education
                </motion.p>
                <motion.h2 className="section-title" {...inView}>
                  Academic base
                </motion.h2>
              </div>
            </div>
            <motion.p className="section-lead" {...inView}>
              Strong fundamentals in computer science and software engineering.
            </motion.p>
          </div>

          <motion.div
            className="edu-v2"
            {...inView}
            whileHover={reduce ? undefined : { scale: 1.01 }}
          >
            <div className="edu-icon-v2">🎓</div>
            <div>
              <h3>B.Tech in Computer Science</h3>
              <p className="edu-school-v2">Chitkara University, Rajpura</p>
              <div className="edu-meta-v2">
                <span>Nov 2022 — Jun 2026</span>
                <span className="cgpa-pill">CGPA 8.9 / 10</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-block" id="contact">
        <div className="shell">
          <SpotlightCard className="contact-shell">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease }}
            >
              <p className="section-tag">Contact</p>
              <h2 className="section-title" style={{ marginTop: "0.35rem" }}>
                Let&apos;s build together
              </h2>
              <p
                className="section-lead"
                style={{ margin: "0.75rem auto 0", textAlign: "center" }}
              >
                Internships, new grad roles, or ambitious side projects — I&apos;d
                love to hear from you.
              </p>
              <div className="contact-links-v2">
                <button
                  type="button"
                  className="contact-chip contact-chip--copy"
                  title="Copy email address"
                  onClick={() =>
                    copyText(
                      "jaigoel1201@gmail.com",
                      "Email copied to clipboard",
                    )
                  }
                >
                  <MailIcon />
                  jaigoel1201@gmail.com
                </button>
                <a
                  href="https://www.linkedin.com/in/jaigoel12"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-chip"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                  LinkedIn
                </a>
                <a
                  href="https://github.com/JaiGoel12"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-chip"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                  GitHub
                </a>
                <a
                  href="https://leetcode.com/jaigoel1201"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-chip"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
                  </svg>
                  LeetCode
                </a>
                <button
                  type="button"
                  className="contact-chip contact-chip--copy"
                  title="Copy phone number"
                  onClick={() =>
                    copyText("+919812476217", "Phone number copied")
                  }
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.1 19.79 19.79 0 0 1 1.61 4.48 2 2 0 0 1 3.6 2.26h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.06 6.06l.9-.9a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  +91 98124 76217
                </button>
              </div>
            </motion.div>
          </SpotlightCard>
        </div>
      </section>

      <AnimatePresence>
        {copied ? (
          <motion.div
            role="status"
            aria-live="polite"
            className="site-toast"
            initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.28 }}
          >
            {copied}
          </motion.div>
        ) : null}
      </AnimatePresence>

      <ScrollToTop />

      <footer className="footer-v2">
        <span>© 2026 Jai Kumar Goel</span>
        <span>Next.js · WebGL field · canvas links · pointer glow</span>
      </footer>
      </div>
    </>
  );
}
