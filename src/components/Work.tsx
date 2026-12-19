import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { FEATURED_PROJECTS, MORE_PROJECTS, formatNumber, projectUrl } from "@/data/projects";

const Work = () => {
  return (
    <section className="work-section" id="work">
      <div className="container">
        <ScrollReveal direction="up" distance={30} duration={0.6}>
          <div className="work-header">
            <div className="section-tag">04 / Selected Work</div>
            <h2 className="work-title">Featured Projects</h2>
          </div>
        </ScrollReveal>

        <div className="projects-list">
          {FEATURED_PROJECTS.map((proj, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <ScrollReveal
                key={proj.id}
                direction="up"
                distance={35}
                duration={0.7}
                delay={idx * 0.08}
              >
                <a
                  className={`project-row ${isReversed ? "reversed" : ""}`}
                  id={`project-${proj.id}`}
                  href={projectUrl(proj.id)}
                  aria-label={`Read the ${proj.name} case study`}
                >
                  {/* Visual Art Panel */}
                  <div className="project-visual-col" aria-hidden="true">
                    <div
                      className="project-visual-panel"
                      dangerouslySetInnerHTML={{ __html: proj.artSvg }}
                    />
                  </div>

                  {/* Info Column */}
                  <div className="project-info-col">
                    <span className="project-category">{formatNumber(idx + 1)} · {proj.category}</span>
                    <h3 className="project-name">{proj.name}</h3>
                    <p className="project-description">{proj.description}</p>

                    <div className="project-pills">
                      {proj.stack.map((st) => (
                        <span key={st} className="project-pill">
                          {st}
                        </span>
                      ))}
                    </div>

                    <div className="project-outcome">
                      <span>Focus:</span>
                      <span className="project-outcome-metric">{proj.outcome}</span>
                    </div>

                    <div className="case-study-prompt">Explore Case Study ↗</div>
                  </div>
                </a>
              </ScrollReveal>
            );
          })}
        </div>

        <section className="more-projects" id="more-projects" aria-labelledby="more-projects-title">
          <div className="more-projects-header">
            <div className="section-tag">More from the workbench</div>
            <h3 id="more-projects-title">More Projects</h3>
          </div>
          <div className="more-projects-grid">
            {MORE_PROJECTS.map((project, index) => (
              <a
                className="more-project-card"
                key={project.id}
                id={`more-project-${project.id}`}
                href={projectUrl(project.id)}
                aria-label={`Read more about ${project.name}`}
              >
                <span className="more-project-index">{formatNumber(index + 1)} / {project.category}</span>
                <h4>{project.name}</h4>
                <p>{project.description}</p>
                <span className="more-project-stack">{project.stack}</span>
                <span className="more-project-link">About the project ↗</span>
              </a>
            ))}
          </div>
        </section>
      </div>

      <style>{`
        .work-section {
          scroll-margin-top: 3.5rem;
          padding: clamp(3.5rem, 8vh, 8rem) 0;
          position: relative;
          border-bottom: 1px solid var(--hairline);
        }

        .work-header {
          margin-bottom: clamp(2.5rem, 6vh, 5rem);
        }

        .work-title {
          font-family: var(--font-display);
          font-weight: 800;
          font-size: clamp(2.2rem, 7vw, 7rem);
          line-height: 0.92;
          letter-spacing: -0.04em;
          text-transform: uppercase;
          color: var(--bone);
        }

        .projects-list {
          display: flex;
          flex-direction: column;
          gap: clamp(3.5rem, 7vh, 7rem);
        }

        #more-projects, .project-row, .more-project-card {
          scroll-margin-top: 6.5rem;
        }

        .more-projects {
          margin-top: clamp(5rem, 10vh, 9rem);
          padding-top: 2rem;
          border-top: 1px solid var(--hairline-strong);
        }

        .more-projects-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .more-projects-header h3 {
          font-family: var(--font-display);
          font-size: clamp(1.8rem, 4vw, 3.25rem);
          font-weight: 800;
          letter-spacing: -0.04em;
          text-transform: uppercase;
        }

        .more-projects-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1px;
          background: var(--hairline-strong);
          border: 1px solid var(--hairline-strong);
        }

        .more-project-card {
          min-height: 220px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          padding: clamp(1.25rem, 3vw, 2rem);
          background: var(--ink);
        }

        .more-project-index {
          color: var(--accent);
          font: 0.7rem/1.5 var(--font-mono);
          letter-spacing: 0.07em;
          text-transform: uppercase;
        }

        .more-project-card h4 {
          font: 700 clamp(1.25rem, 2vw, 1.7rem)/1.15 var(--font-display);
          letter-spacing: -0.025em;
          margin: 1.15rem 0 0.6rem;
        }

        .more-project-card p {
          color: var(--muted-gray);
          font-size: 0.92rem;
          line-height: 1.6;
          margin-bottom: 1.2rem;
        }

        .more-project-stack {
          margin-top: auto;
          color: var(--bone);
          font: 0.68rem/1.5 var(--font-mono);
        }

        .more-project-card:hover h4,
        .more-project-card:focus-visible h4 {
          color: #91a0ff;
        }

        .more-project-card:focus-visible {
          outline-offset: -3px;
        }

        .more-project-link {
          margin-top: 1rem;
          font: 500 0.75rem/1.5 var(--font-mono);
          color: #91a0ff;
        }

        .project-row {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: clamp(2rem, 5vw, 6rem);
          align-items: center;
          cursor: pointer;
        }

        .project-row.reversed {
          grid-template-columns: 0.85fr 1.15fr;
        }

        .project-row.reversed .project-visual-col {
          order: 2;
        }

        .project-row.reversed .project-info-col {
          order: 1;
        }

        .project-visual-panel {
          position: relative;
          width: 100%;
          aspect-ratio: 16/10;
          border-radius: 12px;
          overflow: hidden;
          background: var(--surface);
          border: 1px solid var(--hairline-strong);
          transition: transform 0.5s var(--ease-out), border-color 0.4s;
        }

        .project-row:hover .project-visual-panel {
          transform: scale(1.02);
          border-color: var(--accent);
        }

        .project-category {
          font-family: var(--font-mono);
          font-size: 0.74rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--accent);
          margin-bottom: 0.75rem;
        }

        .project-name {
          font-family: var(--font-display);
          font-weight: 800;
          font-size: clamp(2.5rem, 5vw, 4.5rem);
          line-height: 0.95;
          letter-spacing: -0.035em;
          margin-bottom: 1.25rem;
          color: var(--bone);
          transition: color 0.35s var(--ease-out), transform 0.35s var(--ease-out);
        }

        .project-row:hover .project-name {
          color: var(--accent);
          transform: translateX(10px);
        }

        .project-description {
          font-size: 1.05rem;
          color: var(--muted-gray);
          line-height: 1.6;
          margin-bottom: 1.5rem;
          max-width: 48ch;
        }

        .project-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 1.75rem;
        }

        .project-pill {
          font-family: var(--font-mono);
          font-size: 0.72rem;
          color: var(--bone);
          background: var(--deep-gray);
          border: 1px solid var(--hairline);
          padding: 0.3rem 0.75rem;
          border-radius: 9999px;
        }

        .project-outcome {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.9rem;
          color: var(--bone);
          font-weight: 500;
          padding-top: 1.25rem;
          border-top: 1px solid var(--hairline);
        }

        .project-outcome-metric {
          color: var(--accent);
          font-family: var(--font-mono);
          font-weight: 600;
        }

        .case-study-prompt {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          margin-top: 1.25rem;
          font-family: var(--font-mono);
          font-size: 0.78rem;
          color: var(--accent);
          letter-spacing: 0.08em;
          font-weight: 500;
        }

        @media (max-width: 860px) {
          .more-projects-grid {
            grid-template-columns: 1fr;
          }
          .project-row, .project-row.reversed {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
          .project-row.reversed .project-visual-col { order: 1; }
          .project-row.reversed .project-info-col { order: 2; }
          .project-name {
            font-size: clamp(1.75rem, 5.5vw, 2.5rem);
          }
        }
      `}</style>
    </section>
  );
};

export default Work;
