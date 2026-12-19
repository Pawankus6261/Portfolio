import { useEffect, useLayoutEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy } from "lucide-react";
import ProjectCover from "@/components/ProjectCover";
import ServiceArtwork from "@/components/ServiceArtwork";
import { formatNumber, projectUrl } from "@/data/projects";
import { SERVICES, type ServiceWorkSample } from "@/data/services";
import "./ServiceDetailPage.css";

const email = "contact.pawan62@gmail.com";

const serviceRedirects = new Map([
  ["business-websites", "/services/website-development"],
  ["web-apps-dashboards", "/services/saas-platforms"],
  ["interactive-front-ends", "/services/website-development"],
  ["visual-design", "/services/poster-design"],
  ["video-editing", "/#services"],
  ["ai-agents-automation", "/#services"],
  ["web-design", "/#services"],
]);

function WorkPreview({ sample, href }: { sample: ServiceWorkSample; href?: string }) {
  const { media, projectId, title, website } = sample;
  if (media?.type === "video") {
    return (
      <div className="service-preview">
        <video controls preload="metadata" src={media.src} poster={media.poster} aria-label={title} />
      </div>
    );
  }
  const cover = media
    ? <img src={media.src} alt={media.alt ?? title} loading="lazy" />
    : projectId && <ProjectCover id={projectId} />;
  if (!cover) return null;
  if (!href || (!media && projectId === "vaitra")) {
    return <div className="service-preview">{cover}</div>;
  }
  return (
    <a className="service-preview" href={href} tabIndex={-1}
      target={website ? "_blank" : undefined} rel={website ? "noopener noreferrer" : undefined}
      aria-label={website ? `Visit ${title} website in a new tab` : `Read about ${title}`}>
      {cover}
    </a>
  );
}

function WorkExample({ sample }: { sample: ServiceWorkSample }) {
  const project = sample.href ?? (sample.projectId && projectUrl(sample.projectId));
  return (
    <article className="service-example">
      <WorkPreview sample={sample} href={sample.website ?? project} />
      <div className="service-example-copy">
        <p className="service-label">{sample.category}</p>
        <h3>{sample.title}</h3>
        <p>{sample.description}</p>
        <div className="service-example-links">
          {sample.website && (
            <a href={sample.website} target="_blank" rel="noopener noreferrer"
              aria-label={`Visit ${sample.title} website in a new tab`}>
              Visit website <ArrowUpRight aria-hidden="true" />
            </a>
          )}
          {project && (
            <a href={project} aria-label={`Read about ${sample.title}`}>
              {sample.website ? "Read case study" : "View project"} <ArrowRight aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function EmailCopy({ mailtoHref }: { mailtoHref: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");

  useEffect(() => {
    if (status !== "copied") return;
    const timer = window.setTimeout(() => setStatus("idle"), 2500);
    return () => window.clearTimeout(timer);
  }, [status]);

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  };

  return (
    <div className="service-email">
      <a href={mailtoHref}>{email}</a>
      <button type="button" onClick={copyAddress} aria-label="Copy email address" title="Copy email address">
        {status === "copied" ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
      </button>
      <span role="status">
        {status === "copied" && "Email copied"}
        {status === "manual" && "Select the email address to copy it."}
      </span>
    </div>
  );
}

export default function ServiceDetailPage() {
  const { serviceSlug = "" } = useParams<{ serviceSlug: string }>();
  const index = SERVICES.findIndex(item => item.slug === serviceSlug);
  const service = SERVICES[index];
  const redirect = serviceRedirects.get(serviceSlug);

  useLayoutEffect(() => {
    if (redirect) return;
    const previousTitle = document.title;
    document.title = service ? `${service.title} | Pawan Kushwaha` : "Service not found | Pawan Kushwaha";
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
    return () => { document.title = previousTitle; };
  }, [service, redirect]);

  if (redirect) return <Navigate to={redirect} replace />;
  if (!service) {
    return (
      <main className="service-page service-missing">
        <p className="service-label">404 / Service not found</p>
        <h1>This page isn’t here.</h1>
        <a href="/#services" className="service-button"><ArrowLeft aria-hidden="true" /> All services</a>
      </main>
    );
  }

  const next = SERVICES[(index + 1) % SERVICES.length];
  const previous = SERVICES[(index + SERVICES.length - 1) % SERVICES.length];
  const enquire = `mailto:${email}?subject=${encodeURIComponent("Project enquiry: " + service.title)}`;
  const contactPath = `/?service=${encodeURIComponent(service.slug)}#contact`;
  const hasWork = service.work.length > 0;
  const scopeTitle = service.scopeTitle ?? "What’s included";

  return (
    <main className={`service-page service-${service.slug}`}>
      <nav className="service-bar" aria-label="Service navigation">
        <a className="service-brand" href="/" aria-label="Pawan Kushwaha homepage">
          <b>PK</b> <span>Pawan Kushwaha</span>
        </a>
        <a className="service-back" href="/#services"><ArrowLeft aria-hidden="true" /> All services</a>
        <div className="service-arrows">
          <Link to={`/services/${previous.slug}`} aria-label={`Previous service, ${previous.title}`} title={previous.title}>
            <ArrowLeft aria-hidden="true" />
          </Link>
          <Link to={`/services/${next.slug}`} aria-label={`Next service, ${next.title}`} title={next.title}>
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </nav>

      <header className="service-hero">
        <div className="service-intro">
          <p className="service-label">Service {service.number} <span>/ {formatNumber(SERVICES.length)}</span></p>
          <h1>{service.title}<span aria-hidden="true">.</span></h1>
          <p className="service-description">{service.description}</p>
          <div className="service-actions">
            <Link to={contactPath} className="service-button">Discuss a project <ArrowUpRight aria-hidden="true" /></Link>
            <a href={hasWork ? "#selected-work" : "#scope"} className="service-jump">
              {hasWork ? "View work" : scopeTitle} <ArrowDown aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="service-artboard" aria-hidden="true">
          <ServiceArtwork slug={service.slug} />
        </div>
      </header>

      <section className="service-scope" id="scope" aria-labelledby="scope-heading">
        <h2 className="service-label" id="scope-heading">{scopeTitle}</h2>
        <ol className={service.deliverables.length === 8 ? "service-scope-grid-4" : service.deliverables.length > 4 ? "service-scope-multirow" : undefined}>
          {service.deliverables.map(([title, detail], i) => (
            <li key={title}>
              <span className="service-label" aria-hidden="true">{formatNumber(i + 1)}</span>
              <h3>{title}</h3>
              <p>{detail}</p>
            </li>
          ))}
        </ol>
      </section>

      {hasWork && (
        <section className="service-work" id="selected-work" aria-labelledby="selected-work-heading">
          <h2 id="selected-work-heading">Selected work<span aria-hidden="true">.</span></h2>
          <div className="service-examples">
            {service.work.map(sample => <WorkExample sample={sample} key={sample.title} />)}
          </div>
        </section>
      )}

      <section className="service-enquiry" aria-labelledby="enquiry-heading">
        <div>
          <h2 id="enquiry-heading">Let’s talk<span aria-hidden="true">.</span></h2>
          <p>{service.brief}</p>
        </div>
        <div>
          <Link to={contactPath} className="service-button">Start an enquiry <ArrowUpRight aria-hidden="true" /></Link>
          <EmailCopy key={service.slug} mailtoHref={enquire} />
        </div>
      </section>

      <footer className="service-footer">
        <a className="service-back" href="/#services"><ArrowLeft aria-hidden="true" /> All services</a>
        <Link className="service-next" to={`/services/${next.slug}`}>
          <span className="service-label">Next service</span>
          <strong>{next.title} <ArrowRight aria-hidden="true" /></strong>
        </Link>
      </footer>
    </main>
  );
}
