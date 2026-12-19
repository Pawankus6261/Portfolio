import { useEffect, useRef } from "react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/animations/ScrollReveal";

const ABOUT_TEXT = "I build with people and for real use.";

const ABOUT_DETAILS = [
  "I started building for the web in 2024. In 2025, my team took Vaitra, a healthcare prototype, to a Bhopal hackathon. In December 2026, I helped run an eight-hour AI challenge for 250 people on campus.",
  "That experience shapes what I build: event dashboards that consider the registration desk, mentors, and evaluators, along with websites and web apps people can use day to day.",
  "I work mainly with React, Next.js, Python, FastAPI, and PostgreSQL. I’m studying Computer Science and Engineering with a focus on AI and Machine Learning at BIST Bhopal.",
];

const FACTS = [
  { label: "01 · Community", value: "Founder & Community Head · DevLinkHub" },
  { label: "02 · Location", value: "Bhopal, India" },
  { label: "03 · Education", value: "BIST · CSE (AI & ML) · 2024–2028" },
  { label: "04 · Languages", value: "Hindi & English" },
];

const About = () => {
  const paragraphRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const p = paragraphRef.current;
    if (!p) return;

    const words = p.querySelectorAll<HTMLSpanElement>(".scroll-word");

    const onScroll = () => {
      const triggerY = window.innerHeight * 0.78;
      words.forEach((w) => {
        const rect = w.getBoundingClientRect();
        if (rect.top < triggerY) {
          w.classList.add("lit");
        } else {
          w.classList.remove("lit");
        }
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const words = ABOUT_TEXT.split(" ");

  return (
    <section className="about-section" id="about">
      <div className="container">
        <ScrollReveal direction="up" distance={20} duration={0.5}>
          <div className="section-tag">01 / About</div>
        </ScrollReveal>

        {/* Huge Editorial Statement with Progressive Word Lighting */}
        <ScrollReveal direction="up" distance={30} duration={0.7} delay={0.1}>
          <p className="about-paragraph" ref={paragraphRef}>
            {words.map((word, idx) => (
              <span key={idx}>
                <span className="scroll-word">{word}</span>
              </span>
            ))}
          </p>
        </ScrollReveal>

        <ScrollReveal direction="up" distance={20} duration={0.6} delay={0.15}>
          <div className="about-details">
            {ABOUT_DETAILS.map((detail) => <p key={detail}>{detail}</p>)}
          </div>
        </ScrollReveal>

        {/* Minimal Facts Row with Staggered Entrance */}
        <StaggerContainer className="facts-grid" delayChildren={0.15} staggerDelay={0.09}>
          {FACTS.map((fact, idx) => (
            <StaggerItem key={idx}>
              <div className="fact-item">
                <span className="fact-label">{fact.label}</span>
                <span className="fact-value">{fact.value}</span>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      <style>{`
        .about-section {
          padding: clamp(3.5rem, 8vh, 8rem) 0;
          position: relative;
          border-bottom: 1px solid var(--hairline);
        }

        .about-paragraph {
          font-family: var(--font-display);
          font-weight: 700;
          font-size: clamp(1.4rem, 4.2vw, 4.4rem);
          line-height: 1.35;
          letter-spacing: -0.025em;
          color: #24242a;
          max-width: 1200px;
          margin-bottom: clamp(2.5rem, 6vh, 6rem);
          word-spacing: 0.08em;
        }

        .scroll-word {
          display: inline-block;
          margin-right: 0.28em;
          margin-bottom: 0.12em;
          transition: color 0.25s ease, opacity 0.25s ease;
          opacity: 0.22;
          color: #383842;
        }

        .scroll-word.lit {
          opacity: 1;
          color: var(--bone);
        }

        .about-details {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: clamp(1.25rem, 3vw, 3rem);
          max-width: 1120px;
          margin: -1rem 0 clamp(2.5rem, 6vh, 6rem);
        }

        .about-details p {
          color: var(--muted-gray);
          font-size: 1rem;
          line-height: 1.75;
        }

        .facts-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 2rem;
          padding-top: 2.5rem;
          border-top: 1px solid var(--hairline);
        }

        .fact-item {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .fact-label {
          font-family: var(--font-mono);
          font-size: 0.72rem;
          letter-spacing: 0.1em;
          color: var(--muted-gray);
          text-transform: uppercase;
        }

        .fact-value {
          font-size: 1.05rem;
          font-weight: 500;
          color: var(--bone);
          letter-spacing: -0.01em;
        }

        @media (max-width: 640px) {
          .about-details {
            grid-template-columns: 1fr;
            gap: 0.5rem;
            margin-top: -1.5rem;
          }
          .facts-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
            padding-top: 2rem;
          }
          .fact-value {
            font-size: 0.98rem;
          }
        }
      `}</style>
    </section>
  );
};

export default About;
