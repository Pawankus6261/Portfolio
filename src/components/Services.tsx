import { Link } from "react-router-dom";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { SERVICES } from "@/data/services";

const Services = () => (
  <section className="services-section" id="services">
    <div className="container">
      <ScrollReveal direction="up" distance={24} duration={0.55}>
        <div className="services-heading">
          <div>
            <div className="section-tag">02 / Services</div>
            <h2>Digital <span>solutions.</span></h2>
          </div>
          <p>I build websites, apps and SaaS platforms, design posters and brand identities, and manage social media.</p>
        </div>
      </ScrollReveal>

      <div className="services-offer-grid">
        {SERVICES.map((service, index) => (
          <ScrollReveal key={service.slug} direction="up" distance={22} duration={0.5} delay={(index % 3) * 0.055}>
            <Link
              to={`/services/${service.slug}`}
              className="service-offer-card"
              aria-label={`View service details for ${service.title}`}
            >
              <span className="service-offer-index">{service.number} / OFFER</span>
              <div className="service-offer-copy">
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
              </div>
              <div className="service-offer-footer">
                <span>{service.work.length ? "VIEW SERVICE & WORK" : "VIEW SERVICE"}</span>
                <span aria-hidden="true">↗</span>
              </div>
            </Link>
          </ScrollReveal>
        ))}
      </div>

      <div className="services-bottom-line">
        <span>Have something specific in mind?</span>
        <a href="#contact">Tell me about it ↗</a>
      </div>
    </div>

    <style>{`
      .services-section {
        position: relative;
        scroll-margin-top: 3.5rem;
        padding: clamp(3.5rem, 8vh, 8rem) 0;
        overflow: hidden;
        color: var(--bone);
        background: var(--ink);
        border-bottom: 1px solid var(--hairline);
      }

      .services-heading {
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        gap: 2rem;
        margin-bottom: clamp(2rem, 5vh, 4rem);
      }

      .services-heading h2 {
        margin-top: 0.65rem;
        font: 800 clamp(2.35rem, 6.5vw, 6rem)/0.93 var(--font-display);
        letter-spacing: -0.045em;
        text-transform: uppercase;
      }

      .services-heading h2 span {
        color: var(--accent);
      }

      .services-heading > p {
        max-width: 34ch;
        padding-bottom: 0.35rem;
        color: var(--muted-gray);
        font-size: 1rem;
        line-height: 1.6;
      }

      .services-offer-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 1px;
        overflow: hidden;
        border: 1px solid var(--hairline-strong);
        border-radius: 1rem;
        background: var(--hairline-strong);
      }

      .service-offer-card {
        position: relative;
        display: flex;
        height: 100%;
        min-height: 250px;
        flex-direction: column;
        align-items: flex-start;
        justify-content: space-between;
        padding: clamp(1.15rem, 1.8vw, 1.7rem);
        overflow: hidden;
        color: var(--bone);
        background: linear-gradient(145deg, #101014, #09090c 70%);
        transition: background 0.3s ease, transform 0.3s ease;
      }

      .service-offer-card::before {
        content: "";
        position: absolute;
        width: 14rem;
        height: 14rem;
        right: -8rem;
        top: -8rem;
        border-radius: 50%;
        background: rgba(91, 108, 255, 0.16);
        filter: blur(38px);
        opacity: 0;
        transition: opacity 0.35s ease;
        pointer-events: none;
      }

      .service-offer-card:hover,
      .service-offer-card:focus-visible {
        z-index: 1;
        background: linear-gradient(145deg, #171821, #0d0d12 72%);
      }

      .service-offer-card:focus-visible {
        outline: 2px solid #91a1ff;
        outline-offset: -3px;
      }

      .service-offer-card:hover::before,
      .service-offer-card:focus-visible::before {
        opacity: 1;
      }

      .service-offer-index,
      .service-offer-footer {
        position: relative;
        z-index: 1;
        font: 0.65rem/1.5 var(--font-mono);
        letter-spacing: 0.09em;
      }

      .service-offer-index {
        color: var(--accent);
        text-transform: uppercase;
      }

      .service-offer-copy {
        position: relative;
        z-index: 1;
        margin: 1.8rem 0;
        flex: 1;
      }

      .service-offer-copy h3 {
        margin-bottom: 0.65rem;
        font: 700 clamp(1.3rem, 1.9vw, 1.7rem)/1.1 var(--font-display);
        letter-spacing: -0.03em;
        text-wrap: balance;
        overflow-wrap: anywhere;
        transition: color 0.25s ease;
      }

      .service-offer-card:hover .service-offer-copy h3,
      .service-offer-card:focus-visible .service-offer-copy h3 {
        color: var(--accent);
      }

      .service-offer-copy p {
        max-width: 36ch;
        color: #aaaab5;
        font-size: 0.9rem;
        line-height: 1.6;
      }

      .service-offer-footer {
        position: relative;
        z-index: 1;
        display: flex;
        width: 100%;
        align-items: center;
        justify-content: space-between;
        padding-top: 0.9rem;
        border-top: 1px solid var(--hairline);
        color: var(--bone);
      }

      .service-offer-footer span:last-child {
        color: var(--accent);
        font-size: 1rem;
        transition: transform 0.25s ease;
      }

      .service-offer-card:hover .service-offer-footer span:last-child,
      .service-offer-card:focus-visible .service-offer-footer span:last-child {
        transform: translate(3px, -3px);
      }

      .services-bottom-line {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        margin-top: 1.35rem;
        color: var(--muted-gray);
        font: 0.7rem/1.5 var(--font-mono);
      }

      .services-bottom-line a {
        color: var(--accent);
        transition: color 0.2s ease;
      }

      .services-bottom-line a:hover {
        color: var(--bone);
      }

      @media (max-width: 1080px) {
        .services-heading {
          align-items: flex-start;
          flex-direction: column;
          gap: 0.75rem;
        }
        .services-offer-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }

      @media (max-width: 560px) {
        .services-offer-grid {
          grid-template-columns: 1fr;
        }
        .service-offer-card {
          min-height: 210px;
        }
        .service-offer-copy {
          margin: 1.15rem 0;
        }
        .services-bottom-line {
          align-items: flex-start;
          flex-direction: column;
        }
      }
    `}</style>
  </section>
);

export default Services;
