import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/animations/ScrollReveal";

interface TechItem {
  name: string;
  desc: string;
  category: string;
}

const TECHNOLOGIES: TechItem[] = [
  { name: "JavaScript", desc: "Language for building interactive web interfaces.", category: "Web interfaces" },
  { name: "TypeScript", desc: "Typed JavaScript for front-end and full-stack work.", category: "Web interfaces" },
  { name: "React", desc: "Component-based interfaces for websites and dashboards.", category: "Web interfaces" },
  { name: "Next.js", desc: "React framework for building web applications.", category: "Web interfaces" },
  { name: "Tailwind", desc: "Utility classes for styling responsive interfaces.", category: "Web interfaces" },
  { name: "Python", desc: "Programming language used across APIs and AI projects.", category: "APIs & data" },
  { name: "FastAPI", desc: "Python framework for building web APIs.", category: "APIs & data" },
  { name: "Node.js", desc: "JavaScript runtime for server-side applications.", category: "APIs & data" },
  { name: "SQL", desc: "Query language for working with relational data.", category: "APIs & data" },
  { name: "PostgreSQL", desc: "Relational database used in web applications.", category: "APIs & data" },
  { name: "Figma", desc: "Interface design and prototyping.", category: "Design & motion" },
  { name: "Affinity", desc: "Creative design for posters, branding, and visual assets.", category: "Design & motion" },
  { name: "Canva", desc: "Posters, social graphics, and editable templates.", category: "Design & motion" },
  { name: "GSAP", desc: "Animation timelines and web motion.", category: "Design & motion" },
  { name: "Lenis", desc: "Smooth scrolling for web experiences.", category: "Design & motion" },
  { name: "Canvas", desc: "Browser canvas for custom visual work.", category: "Design & motion" },
  { name: "Three.js", desc: "3D graphics in the browser.", category: "Design & motion" },
  { name: "React Native", desc: "React-based mobile application development.", category: "Mobile" },
  { name: "Expo", desc: "Tools for developing React Native applications.", category: "Mobile" },
  { name: "OpenCV", desc: "Image and video processing for computer vision.", category: "AI & vision" },
  { name: "NumPy", desc: "Numerical computing with Python.", category: "AI & vision" },
  { name: "PyTorch", desc: "Machine learning and computer vision projects.", category: "AI & vision" },
  { name: "TensorFlow", desc: "Machine learning and AI development.", category: "AI & vision" },
  { name: "OCR", desc: "Extracting text from images and documents.", category: "AI & vision" },
  { name: "AWS fundamentals", desc: "Foundational knowledge of Amazon Web Services.", category: "Cloud" },
  { name: "EC2", desc: "AWS virtual server instances.", category: "Cloud" },
  { name: "Docker", desc: "Packaging and running applications in containers.", category: "Cloud" },
  { name: "Vercel", desc: "Hosting and deploying web projects.", category: "Cloud" },
  { name: "Events", desc: "Planning and supporting student tech events.", category: "Community" },
  { name: "Partner outreach", desc: "Coordinating with community and event partners.", category: "Community" },
  { name: "Team coordination", desc: "Working with organisers and contributors.", category: "Community" },
  { name: "Public speaking", desc: "Sharing technical resources and event information.", category: "Community" },
  { name: "Student support", desc: "Helping students find resources and collaborators.", category: "Community" },
];

const CATEGORIES = [...new Set(TECHNOLOGIES.map((item) => item.category))];

const TechStack = () => {
  const [activeTech, setActiveTech] = useState<TechItem>(TECHNOLOGIES[0]);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section className="stack-section" id="stack">
      <div className="container">
        <ScrollReveal direction="up" distance={30} duration={0.65}>
          <div className="stack-header">
            <div>
              <div className="section-tag" style={{ color: "var(--ink)" }}>
                03 / Tools & Skills
              </div>
              <h2 className="stack-title">Tools & Skills</h2>
            </div>
            <p className="stack-subtitle">
              The tools and skills I use across web, mobile, AI, design, and community work.
            </p>
          </div>
        </ScrollReveal>

        {/* Grouped interactive skills, using the original word-cloud treatment. */}
        <div className={`stack-groups ${isHovered ? "has-hover" : ""}`}>
          {CATEGORIES.map((category) => (
            <div className="stack-group" key={category}>
              <h3 className="stack-category-label">{category}</h3>
              <StaggerContainer className="word-cloud-container" staggerDelay={0.025} delayChildren={0.04}>
                {TECHNOLOGIES.filter((item) => item.category === category).map((item) => (
                  <StaggerItem key={item.name} yOffset={12} scale>
                    <motion.button
                      className={`cloud-tag ${activeTech.name === item.name ? "active-tag" : ""}`}
                      onClick={() => setActiveTech(item)}
                      onMouseEnter={() => { setActiveTech(item); setIsHovered(true); }}
                      onFocus={() => { setActiveTech(item); setIsHovered(true); }}
                      onMouseLeave={() => setIsHovered(false)}
                      onBlur={() => setIsHovered(false)}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.96 }}
                      transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    >
                      {item.name}
                    </motion.button>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          ))}
        </div>

        {/* Dynamic Contextual Readout Line with Smooth Cross-Fade Transition */}
        <ScrollReveal direction="up" distance={20} duration={0.5} delay={0.2}>
          <div className="stack-readout-panel">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTech.name}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                style={{ display: "flex", alignItems: "center", gap: "1.25rem", width: "100%", flexWrap: "wrap" }}
              >
                <span className="readout-tag-name">{activeTech.name}</span>
                <span className="readout-description">{activeTech.desc}</span>
              </motion.div>
            </AnimatePresence>
          </div>
        </ScrollReveal>

      </div>

      <style>{`
        .stack-section {
          background: var(--bone);
          color: var(--ink);
          padding: clamp(3.5rem, 8vh, 8rem) 0;
          position: relative;
          border-bottom: 1px solid rgba(0, 0, 0, 0.1);
        }

        .stack-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: clamp(2.5rem, 5vh, 4rem);
          flex-wrap: wrap;
          gap: 1.5rem;
        }

        .stack-title {
          font-family: var(--font-display);
          font-weight: 800;
          font-size: clamp(2.2rem, 6vw, 6rem);
          line-height: 0.92;
          letter-spacing: -0.04em;
          text-transform: uppercase;
        }

        .stack-subtitle {
          font-size: 1.05rem;
          color: #555560;
          max-width: 38ch;
        }

        .word-cloud-container {
          display: flex;
          flex-wrap: wrap;
          gap: clamp(0.5rem, 1.8vw, 1.75rem);
          align-items: center;
          justify-content: flex-start;
          margin-bottom: 0;
        }

        .stack-groups {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 2rem clamp(1.5rem, 4vw, 4rem);
          margin-bottom: clamp(2.5rem, 5vh, 4rem);
        }

        .stack-group {
          padding-top: 1rem;
          border-top: 1px solid rgba(8, 8, 10, 0.14);
        }

        .stack-category-label {
          color: #555560;
          font-family: var(--font-mono);
          font-size: 0.74rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          margin-bottom: 0.9rem;
        }

        .cloud-tag {
          font-family: var(--font-display);
          font-weight: 800;
          font-size: clamp(1rem, 2vw, 1.65rem);
          letter-spacing: -0.035em;
          padding: 0.4rem 0.9rem;
          border-radius: 9999px;
          border: 1px solid rgba(8, 8, 10, 0.12);
          color: var(--ink);
          background: transparent;
          cursor: pointer;
          transition: all 0.3s var(--ease-out);
          will-change: transform;
        }

        .cloud-tag:hover, .cloud-tag:focus-visible, .cloud-tag.active-tag {
          background: var(--accent);
          color: #ffffff;
          border-color: var(--accent);
          transform: translateY(-3px) scale(1.03);
          box-shadow: 0 12px 28px rgba(91, 108, 255, 0.25);
        }

        .stack-groups.has-hover .cloud-tag:not(:hover):not(:focus-visible):not(.active-tag) {
          opacity: 0.3;
        }

        .stack-readout-panel {
          padding: 1.5rem 1.75rem;
          background: #ffffff;
          border-radius: 16px;
          border: 1px solid rgba(8, 8, 10, 0.08);
          display: flex;
          align-items: center;
          gap: 1.25rem;
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.04);
          min-height: 76px;
        }

        .readout-tag-name {
          font-family: var(--font-mono);
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--accent);
          background: rgba(91, 108, 255, 0.08);
          padding: 0.35rem 0.85rem;
          border-radius: 6px;
          white-space: nowrap;
        }

        .readout-description {
          font-size: 1.1rem;
          font-weight: 500;
          color: #202025;
          line-height: 1.4;
          transition: opacity 0.2s ease;
        }

        @media (max-width: 768px) {
          .stack-groups {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
          .cloud-tag {
            font-size: clamp(1rem, 3.2vw, 1.4rem);
            padding: 0.3rem 0.75rem;
          }
          .stack-readout-panel {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.75rem;
            padding: 1.25rem;
          }
          .readout-description {
            font-size: 0.95rem;
            line-height: 1.5;
          }
        }
      `}</style>
    </section>
  );
};

export default TechStack;
