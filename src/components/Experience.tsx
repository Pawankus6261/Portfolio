import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

interface TrajectoryItem {
  id: string;
  category: "experience" | "education" | "certificates";
  year: string;
  period?: string;
  title: string;
  org: string;
  badge?: string;
  desc: string;
  credentialId?: string;
  highlights?: string[];
  link?: string;
  linkLabel?: string;
}

const TRAJECTORY_DATA: TrajectoryItem[] = [
  {
    id: "devlinkhub",
    category: "experience",
    year: "2025",
    period: "Founded 2025 · Founder & Community Head",
    title: "Founder & Community Head",
    org: "DevLinkHub",
    badge: "Community",
    desc: "Lead a student-focused developer community and platform where people can find teammates, projects, and hands-on challenges.",
    highlights: ["Lead community outreach, event planning, partner work, the website, and tools for events."],
    link: "https://www.devlinkhub.in/about",
    linkLabel: "Meet the team ↗",
  },
  {
    id: "arrival-x",
    category: "experience",
    year: "",
    period: "Creative & Digital Lead",
    title: "Creative & Digital Lead",
    org: "The Arrival X",
    badge: "Creative",
    desc: "Creative and digital work across web development, graphic design, creative direction, and community initiatives.",
    link: "https://www.thearrivalx.in/about",
    linkLabel: "Team profile ↗",
  },
  {
    id: "independent-developer",
    category: "experience",
    year: "2024",
    period: "2024 — Present",
    title: "Independent Developer",
    org: "Freelance & personal projects",
    badge: "Web · APIs · AI",
    desc: "Build responsive business websites, dashboards, and backend APIs. Personal work also explores mobile audio, computer vision, and healthcare.",
    highlights: ["Available for freelance websites, web apps, dashboards, and APIs."],
    link: "https://github.com/Pawankus6261",
    linkLabel: "GitHub profile ↗",
  },
  {
    id: "aws-academy-campus-support",
    category: "experience",
    year: "",
    period: "Campus support",
    title: "Course support",
    org: "AWS Academy · Campus support",
    badge: "Cloud",
    desc: "Helped with course invitations and enrollment, class communication, and practical sessions on EC2 and project deployment.",
  },
  {
    id: "gfg-rep",
    category: "experience",
    year: "2026",
    period: "Jan 2026 — Jun 2026",
    title: "Campus Representative",
    org: "GeeksforGeeks",
    badge: "Campus",
    desc: "Supported student coding challenges, data structures and algorithms learning, and campus tech events.",
  },
  {
    id: "google-ambassador",
    category: "experience",
    year: "2025",
    period: "Sep 2025 — Jan 2026",
    title: "Google Student Ambassador",
    org: "Google",
    badge: "Campus",
    desc: "Shared Google developer resources with students and supported campus workshops.",
  },
  {
    id: "bist-college",
    category: "education",
    year: "2024",
    period: "2024 — 2028 · Expected",
    title: "B.Tech · Computer Science & Engineering",
    org: "Bansal Institute of Science & Technology, Bhopal",
    badge: "AI & ML",
    desc: "Bachelor of Technology in Computer Science and Engineering, specialising in Artificial Intelligence and Machine Learning.",
  },
  {
    id: "cert-genai",
    category: "certificates",
    year: "2025",
    period: "Aug 2025",
    title: "Gen AI Academy",
    org: "Google Cloud & Hack2skill",
    badge: "Generative AI",
    desc: "Gen AI Academy certificate.",
  },
  {
    id: "cert-aws",
    category: "certificates",
    year: "2025",
    period: "May 2025",
    title: "AWS Academy Cloud Foundations",
    org: "Amazon Web Services (AWS)",
    badge: "Cloud",
    desc: "AWS Academy Cloud Foundations course.",
  },
  {
    id: "cert-sql",
    category: "certificates",
    year: "2025",
    period: "Apr 2025",
    title: "SQL (Basic)",
    org: "HackerRank",
    badge: "SQL",
    desc: "HackerRank SQL (Basic) certification.",
  },
  {
    id: "cert-deloitte",
    category: "certificates",
    year: "",
    period: "Deloitte · Forage",
    title: "Data Analytics Job Simulation",
    org: "Deloitte via Forage",
    badge: "Analytics",
    desc: "Completed a data analytics job simulation.",
  },
  {
    id: "cert-saylor",
    category: "certificates",
    year: "2024",
    period: "Dec 2024",
    title: "Group Communication & Interview Skills",
    org: "Saylor Academy",
    badge: "Communication",
    desc: "Courses in group communication and interview skills.",
  },
  {
    id: "cert-c-programming",
    category: "certificates",
    year: "2024",
    period: "Sep 2024",
    title: "C Programming",
    org: "Simplilearn",
    badge: "Programming",
    desc: "C Programming course certificate.",
  },
];

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "experience", label: "Experience & Community" },
  { id: "education", label: "Education" },
  { id: "certificates", label: "Certifications" },
] as const;

type FilterType = "all" | "experience" | "education" | "certificates";

const Experience = () => {
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");

  const filteredItems =
    activeFilter === "all"
      ? TRAJECTORY_DATA
      : TRAJECTORY_DATA.filter((item) => item.category === activeFilter);

  return (
    <section className="experience-section" id="experience">
      <div className="container">
        <ScrollReveal direction="up" distance={25} duration={0.5}>
          <div className="section-tag">05 / Experience & Community</div>
        </ScrollReveal>

        <ScrollReveal direction="up" distance={30} duration={0.65} delay={0.1}>
          <div className="trajectory-header">
            <h2 className="work-title">Experience & Community</h2>
            <p className="trajectory-subtitle">
              Community leadership, independent work, campus roles, education, and courses.
            </p>
          </div>
        </ScrollReveal>

        {/* Category Filter Pills */}
        <ScrollReveal direction="up" distance={20} duration={0.5} delay={0.15}>
          <div className="filter-pill-row" role="tablist" aria-label="Trajectory filters">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                role="tab"
                aria-selected={activeFilter === cat.id}
                className={`filter-btn ${activeFilter === cat.id ? "active" : ""}`}
                onClick={() => setActiveFilter(cat.id)}
              >
                {cat.label}
                <span className="filter-count">
                  {cat.id === "all"
                    ? TRAJECTORY_DATA.length
                    : TRAJECTORY_DATA.filter((i) => i.category === cat.id).length}
                </span>
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Trajectory Items List with Smooth Filter Transition */}
        <div className="exp-list">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                className="exp-item"
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="exp-year-col">
                  <span className="exp-year">{item.year}</span>
                  {item.badge && <span className="exp-badge">{item.badge}</span>}
                  {item.period && <span className="exp-period">{item.period}</span>}
                </div>

                <div className="exp-details">
                  <div className="exp-title-row">
                    <h3 className="exp-role-title">{item.title}</h3>
                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="exp-link-icon"
                        aria-label={item.linkLabel ?? `View link for ${item.title}`}
                      >
                        ↗
                      </a>
                    )}
                  </div>

                  <div className="exp-org-row">
                    <span className="exp-role-org">{item.org}</span>
                    {item.credentialId && (
                      <span className="exp-credential-tag">
                        <span className="credential-label">ID:</span>
                        <span className="credential-code">{item.credentialId}</span>
                      </span>
                    )}
                  </div>

                  <p className="exp-desc">{item.desc}</p>

                  {item.highlights && item.highlights.length > 0 && (
                    <ul className="exp-highlights">
                      {item.highlights.map((hl, i) => (
                        <li key={i} className="exp-highlight-item">
                          <span className="bullet-point">▸</span>
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {item.link && (
                    <div className="exp-action-row">
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="exp-verify-pill"
                      >
                        {item.linkLabel ?? (item.category === "certificates" ? "View Credential ↗" : "View Link ↗")}
                      </a>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <style>{`
        .experience-section {
          padding: clamp(3.5rem, 8vh, 8rem) 0;
          position: relative;
          border-bottom: 1px solid var(--hairline);
        }

        .trajectory-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: clamp(2rem, 5vh, 4rem);
          flex-wrap: wrap;
          gap: 1.5rem;
        }

        .trajectory-subtitle {
          font-size: 1.05rem;
          color: var(--muted-gray);
          max-width: 44ch;
          line-height: 1.6;
        }

        .filter-pill-row {
          display: flex;
          flex-wrap: wrap;
          gap: 0.6rem;
          margin-bottom: clamp(2.5rem, 5vh, 4rem);
          padding-bottom: 1.25rem;
          border-bottom: 1px solid var(--hairline);
        }

        .filter-btn {
          font-family: var(--font-mono);
          font-size: 0.78rem;
          font-weight: 500;
          padding: 0.5rem 1.1rem;
          border-radius: 9999px;
          border: 1px solid var(--hairline-strong);
          background: var(--deep-gray);
          color: var(--muted-gray);
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          white-space: nowrap;
          transition: all 0.25s var(--ease-out);
        }

        .filter-btn:hover {
          color: var(--bone);
          border-color: var(--bone);
        }

        .filter-btn.active {
          background: var(--accent);
          color: #ffffff;
          border-color: var(--accent);
          box-shadow: 0 4px 16px var(--accent-glow);
        }

        .filter-count {
          font-size: 0.7rem;
          opacity: 0.75;
          padding: 0.1rem 0.4rem;
          border-radius: 9999px;
          background: rgba(0, 0, 0, 0.2);
        }

        .exp-list {
          display: flex;
          flex-direction: column;
        }

        .exp-item {
          display: grid;
          grid-template-columns: clamp(140px, 22vw, 240px) 1fr;
          gap: 2.5rem;
          padding: clamp(2.2rem, 4.5vh, 3.5rem) 0;
          border-bottom: 1px solid var(--hairline);
          align-items: baseline;
          transition: transform 0.35s var(--ease-out);
        }

        .exp-item:first-child {
          border-top: 1px solid var(--hairline);
        }

        .exp-item:hover {
          transform: translateX(1.2rem);
        }

        .exp-year-col {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .exp-year {
          font-family: 'Bricolage Grotesque', var(--font-display);
          font-weight: 800;
          font-size: clamp(3rem, 6.5vw, 6rem);
          line-height: 0.85;
          letter-spacing: -0.04em;
          color: var(--ink);
          -webkit-text-stroke: 1.8px var(--muted-gray);
          paint-order: stroke fill;
          transition: color 0.35s var(--ease-out), -webkit-text-stroke-color 0.35s;
        }

        .exp-item:hover .exp-year {
          color: var(--accent);
          -webkit-text-stroke-color: var(--accent);
        }

        .exp-badge {
          font-family: var(--font-mono);
          font-size: 0.68rem;
          color: var(--accent);
          letter-spacing: 0.08em;
          text-transform: uppercase;
          background: rgba(91, 108, 255, 0.08);
          border: 1px solid rgba(91, 108, 255, 0.2);
          padding: 0.25rem 0.65rem;
          border-radius: 4px;
          display: inline-block;
          width: fit-content;
        }

        .exp-period {
          font-family: var(--font-mono);
          font-size: 0.68rem;
          color: var(--muted-gray);
          letter-spacing: 0.02em;
        }

        .exp-details {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .exp-title-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .exp-role-title {
          font-family: var(--font-display);
          font-weight: 700;
          font-size: clamp(1.6rem, 2.6vw, 2.4rem);
          letter-spacing: -0.02em;
          color: var(--bone);
        }

        .exp-link-icon {
          color: var(--accent);
          font-size: 1.1rem;
          font-weight: 700;
          transition: transform 0.2s;
        }

        .exp-link-icon:hover {
          transform: translate(2px, -2px);
        }

        .exp-org-row {
          display: flex;
          align-items: center;
          gap: 0.8rem;
          flex-wrap: wrap;
        }

        .exp-credential-tag {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          font-family: var(--font-mono);
          font-size: 0.72rem;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--hairline-strong);
          padding: 0.18rem 0.55rem;
          border-radius: 4px;
        }

        .credential-label {
          color: var(--muted-gray);
          font-weight: 500;
        }

        .credential-code {
          color: var(--bone);
          font-weight: 600;
          letter-spacing: 0.04em;
        }

        .exp-role-org {
          font-family: var(--font-mono);
          font-size: 0.84rem;
          color: var(--accent);
          letter-spacing: 0.05em;
        }

        .exp-desc {
          font-size: 1.05rem;
          color: var(--muted-gray);
          max-width: 65ch;
          line-height: 1.6;
          margin-top: 0.4rem;
        }

        .exp-action-row {
          margin-top: 0.75rem;
          display: flex;
          align-items: center;
          gap: 0.8rem;
        }

        .exp-verify-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-family: var(--font-mono);
          font-size: 0.76rem;
          font-weight: 600;
          color: var(--accent);
          background: rgba(91, 108, 255, 0.08);
          border: 1px solid rgba(91, 108, 255, 0.25);
          padding: 0.35rem 0.85rem;
          border-radius: 9999px;
          text-decoration: none;
          transition: all 0.25s var(--ease-out);
        }

        .exp-verify-pill:hover {
          background: var(--accent);
          color: #ffffff;
          border-color: var(--accent);
          transform: translateY(-2px);
          box-shadow: 0 4px 14px var(--accent-glow);
        }

        .exp-highlights {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          margin-top: 0.75rem;
          padding-left: 0.2rem;
        }

        .exp-highlight-item {
          font-size: 0.95rem;
          color: #c4c0b8;
          display: flex;
          align-items: baseline;
          gap: 0.6rem;
          line-height: 1.5;
        }

        .bullet-point {
          color: var(--accent);
          font-size: 0.8rem;
        }

        @media (max-width: 768px) {
          .filter-pill-row {
            overflow-x: auto;
            flex-wrap: nowrap;
            -webkit-overflow-scrolling: touch;
            padding-bottom: 0.85rem;
            scrollbar-width: none;
          }
          .filter-pill-row::-webkit-scrollbar {
            display: none;
          }
          .exp-item {
            grid-template-columns: 1fr;
            gap: 0.85rem;
            padding: 1.8rem 0;
          }
          .exp-item:hover {
            transform: none;
          }
          .exp-year {
            font-size: clamp(2.2rem, 6.5vw, 6rem);
          }
          .exp-role-title {
            font-size: 1.3rem;
          }
          .exp-desc {
            font-size: 0.96rem;
          }
          .exp-highlight-item {
            font-size: 0.88rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Experience;
