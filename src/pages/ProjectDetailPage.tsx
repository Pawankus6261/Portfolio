import { useEffect, useLayoutEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ProjectCover from "@/components/ProjectCover";
import { FEATURED_PROJECTS, MORE_PROJECTS, formatNumber, projectUrl, type Project } from "@/data/projects";
import { PROJECT_STORIES, type ProjectLink, type StorySection } from "@/data/projectStories";
import "./ProjectDetailPage.css";

function ResourceLink({ link, primary = false }: { link: ProjectLink; primary?: boolean }) {
  const external = link.href.startsWith("https://");
  return (
    <a className={primary ? "story-button" : "story-resource"} href={link.href}
      target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
      {link.label} <span aria-hidden="true">{external ? "↗" : "→"}</span>
    </a>
  );
}

function Contents({ sections }: { sections: StorySection[] }) {
  const [active, setActive] = useState(sections[0].id);

  useEffect(() => {
    const chapters = sections.map(({ id }) => document.getElementById(id));
    const update = () => {
      const offset = window.innerHeight * 0.28;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let current = sections[0].id;
      for (const chapter of chapters) {
        if (!chapter) continue;
        const top = chapter.getBoundingClientRect().top;
        // Two short closing chapters can share the same final scroll position.
        if (atEnd && top >= 0 && chapter.id === window.location.hash.slice(1)) {
          current = chapter.id;
          break;
        }
        if (atEnd || top <= offset) current = chapter.id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("hashchange", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", update);
    };
  }, [sections]);

  return (
    <nav className="story-contents" aria-label="On this page">
      <p className="story-meta">On this page</p>
      <ol>
        {sections.map(({ id, title }, i) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={id === active ? "location" : undefined}>
              <span>{formatNumber(i + 1)}</span>{title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function Chapter({ section }: { section: StorySection }) {
  const { id, title, paragraphs, flow, milestones, link } = section;
  return (
    <section id={id} className="story-chapter" aria-labelledby={`${id}-title`} tabIndex={-1}>
      <h2 id={`${id}-title`}>{title}</h2>
      {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      {flow && (
        <ol className="story-flow">
          {flow.map(step => <li key={step}>{step}</li>)}
        </ol>
      )}
      {milestones && (
        <ol className="story-timeline">
          {milestones.map(item => (
            <li key={item.date}>
              <span className="story-meta">{item.date}</span>
              <h3>{item.heading}</h3>
              <p>{item.description}</p>
              {item.link && <ResourceLink link={item.link} />}
            </li>
          ))}
        </ol>
      )}
      {link && <ResourceLink link={link} />}
    </section>
  );
}

function ProjectArticle({ project, group }: { project: Project; group: readonly Project[] }) {
  const story = PROJECT_STORIES[project.id];
  const featured = group === FEATURED_PROJECTS;
  const index = group.indexOf(project);
  const previous = group[(index + group.length - 1) % group.length];
  const next = group[(index + 1) % group.length];
  const sections = [...story.sections, {
    id: "outcome",
    title: story.outcome.title,
    paragraphs: [story.outcome.text],
  }];

  useLayoutEffect(() => {
    const previousTitle = document.title;
    document.title = `${project.name} | Pawan Kushwaha`;
    // The route is lazy-loaded, so a shared section URL can arrive before its target.
    if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    return () => { document.title = previousTitle; };
  }, [project]);

  return (
    <main className="project-story" id="top">
      <nav className="story-top" aria-label="Project navigation">
        <a href={featured ? "/#work" : "/#more-projects"}>
          <span aria-hidden="true">←</span> All projects
        </a>
        <span className="story-meta">
          {featured ? "Case study" : "More projects"}
          <b>{formatNumber(index + 1)}</b> / {formatNumber(group.length)}
        </span>
      </nav>

      <article>
        <header className="story-hero">
          <div className="story-lead">
            <p className="story-meta">{story.eyebrow}</p>
            <h1 className={`story-title title-${project.id}`}>{project.name}</h1>
            <p className="story-intro">{story.intro}</p>
            <div className="story-actions">
              {story.action && <ResourceLink link={story.action} primary />}
              <a className={story.action ? "story-read" : "story-button"} href={`#${sections[0].id}`}>
                {featured && !story.action ? "Read case study" : "Read more"} <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <ProjectCover id={project.id} />
        </header>

        <dl className="story-facts">
          {story.facts.map(([label, value]) => (
            <div key={label}>
              <dt className="story-meta">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        <div className="story-body">
          <Contents sections={sections} />
          <div>
            {sections.map(section => <Chapter key={section.id} section={section} />)}
          </div>
        </div>
      </article>

      <section className="story-enquiry" aria-labelledby="story-enquiry-heading">
        <div>
          <p className="story-meta">Work together</p>
          <h2 id="story-enquiry-heading">Have something similar in mind?</h2>
          <p>Share your goals, timeline or a reference and I’ll usually reply within 24 hours.</p>
        </div>
        <div className="story-enquiry-actions">
          <Link className="story-button" to="/#contact">
            Discuss a project <span aria-hidden="true">↗</span>
          </Link>
          <a className="story-resource" href="mailto:contact.pawan62@gmail.com">
            contact.pawan62@gmail.com
          </a>
        </div>
      </section>

      <footer className="story-footer">
        <nav aria-label="Browse projects">
          <a href={projectUrl(previous.id)}>
            <span className="story-meta">← Previous project</span>
            <strong>{previous.name}</strong>
          </a>
          <a href={projectUrl(next.id)}>
            <span className="story-meta">Next project →</span>
            <strong>{next.name}</strong>
          </a>
        </nav>
        <div>
          <a href="/">Pawan Kushwaha</a>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}

export default function ProjectDetailPage() {
  const { projectSlug } = useParams();
  const featured = FEATURED_PROJECTS.find(project => project.id === projectSlug);
  const project = featured ?? MORE_PROJECTS.find(project => project.id === projectSlug);

  if (!project) {
    return (
      <main className="project-story story-missing">
        <h1>Project not found</h1>
        <a className="story-button" href="/#work">← All projects</a>
      </main>
    );
  }

  return <ProjectArticle project={project} group={featured ? FEATURED_PROJECTS : MORE_PROJECTS} />;
}
