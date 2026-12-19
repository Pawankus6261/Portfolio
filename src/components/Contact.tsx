import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowDownToLine,
  ArrowUpRight,
  Check,
  Copy,
  Loader2,
  Mail,
} from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { formatNumber } from "@/data/projects";
import { SERVICES } from "@/data/services";

const EMAIL = "contact.pawan62@gmail.com";
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim() ?? "";
const GENERAL_TOPIC = "general";
const TIMELINES = [
  { id: "Flexible", label: "Flexible" },
  { id: "Within 2 weeks", label: "2 weeks" },
  { id: "This month", label: "This month" },
  { id: "1–3 months", label: "1–3 mo" },
] as const;

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Share the brief",
    detail: "Outline the goal, link a reference, or just say hello.",
  },
  {
    num: "02",
    title: "Reply within 24 hrs",
    detail: "I’ll follow up with honest thoughts, questions, and timing.",
  },
  {
    num: "03",
    title: "Align & build",
    detail: "Clear scope, milestones, and deliverables before we start.",
  },
];

const DIRECTORY_LINKS = [
  {
    label: "LinkedIn",
    meta: "in/pawan-kushwaha-ai",
    href: "https://www.linkedin.com/in/pawan-kushwaha-ai/",
    external: true,
    isDownload: false,
  },
  {
    label: "GitHub",
    meta: "@Pawankus6261",
    href: "https://github.com/Pawankus6261",
    external: true,
    isDownload: false,
  },
  {
    label: "Curriculum Vitae",
    meta: "Download PDF",
    href: "/CV_Pawan.pdf",
    download: "Pawan_Kushwaha_CV.pdf",
    external: false,
    isDownload: true,
  },
];

const PROFILE_LINKS = [
  { label: "LeetCode", href: "https://leetcode.com/u/Pawankushwaha6261/" },
  { label: "HackerRank", href: "https://www.hackerrank.com/profile/Pawankush6261" },
  { label: "Credly", href: "https://www.credly.com/users/pawan-kushwaha.ai" },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

function formatBhopalTime(): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    })
      .format(new Date())
      .toUpperCase();
  } catch {
    return "";
  }
}

const Contact = () => {
  const location = useLocation();
  const formId = useId();
  const sheetRef = useRef<HTMLDivElement>(null);

  const [istTime, setIstTime] = useState(formatBhopalTime);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");
  const [briefCopyStatus, setBriefCopyStatus] = useState<"idle" | "copied" | "error">("idle");
  const [selectedService, setSelectedService] = useState<string>(GENERAL_TOPIC);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [timeline, setTimeline] = useState<string>(TIMELINES[0].id);
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [submitError, setSubmitError] = useState("");
  const [submittedInfo, setSubmittedInfo] = useState<{
    name: string;
    email: string;
    serviceLabel: string;
    timeline: string;
  } | null>(null);

  const resetTimer = useRef<ReturnType<typeof setTimeout>>();
  const briefResetTimer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const interval = window.setInterval(() => {
      setIstTime(formatBhopalTime());
    }, 30000);
    return () => {
      window.clearInterval(interval);
      clearTimeout(resetTimer.current);
      clearTimeout(briefResetTimer.current);
    };
  }, []);

  // Pre-select topic when navigating from a service page (/?service=<slug>#contact)
  useEffect(() => {
    const requested = new URLSearchParams(location.search).get("service");
    if (requested && SERVICES.some((service) => service.slug === requested)) {
      setSelectedService(requested);
      setSubmitState((prev) => (prev === "success" ? "idle" : prev));
    }
  }, [location.search]);

  const activeServiceIndex = useMemo(
    () => SERVICES.findIndex((service) => service.slug === selectedService),
    [selectedService]
  );
  const activeService = activeServiceIndex >= 0 ? SERVICES[activeServiceIndex] : undefined;
  const serviceLabel = activeService ? activeService.title : "Something else";
  const activeTopicCode = activeService
    ? formatNumber(activeServiceIndex + 1)
    : formatNumber(SERVICES.length + 1);

  const messagePlaceholder = activeService
    ? activeService.brief
    : "Tell me what you’re building, who it’s for, and any link or reference you’d like to share.";

  const buildBriefText = () => {
    const lines = [
      `Topic: ${serviceLabel}`,
      timeline ? `Timeline: ${timeline}` : "",
      name.trim() ? `Name: ${name.trim()}` : "",
      email.trim() ? `Email: ${email.trim()}` : "",
      "",
      message.trim() || "Hi Pawan, I’d like to discuss a project.",
    ].filter((line, idx, arr) => line !== "" || arr[idx - 1] !== "");
    return lines.join("\n").trim();
  };

  const mailtoDraftHref = useMemo(() => {
    const subject = activeService
      ? `Project enquiry: ${activeService.title}`
      : "Project enquiry";
    const parts = [
      message.trim() || "Hi Pawan, I’d like to discuss a project.",
      "",
      `Topic: ${serviceLabel}`,
      `Timeline: ${timeline}`,
      name.trim() ? `Name: ${name.trim()}` : "",
      email.trim() ? `Reply to: ${email.trim()}` : "",
    ].filter(Boolean);
    return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(parts.join("\n"))}`;
  }, [activeService, email, message, name, serviceLabel, timeline]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopyStatus("copied");
      clearTimeout(resetTimer.current);
      resetTimer.current = setTimeout(() => setCopyStatus("idle"), 2600);
    } catch {
      clearTimeout(resetTimer.current);
      setCopyStatus("error");
    }
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setBriefCopyStatus("copied");
      clearTimeout(briefResetTimer.current);
      briefResetTimer.current = setTimeout(() => setBriefCopyStatus("idle"), 2600);
    } catch {
      clearTimeout(briefResetTimer.current);
      setBriefCopyStatus("error");
    }
  };

  const handleSheetPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || !sheetRef.current) return;
    const rect = sheetRef.current.getBoundingClientRect();
    sheetRef.current.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    sheetRef.current.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) next.name = "Please add your name.";
    if (!email.trim()) next.email = "Please add your email address.";
    else if (!EMAIL_PATTERN.test(email.trim())) next.email = "That email address doesn’t look quite right.";
    if (!message.trim() || message.trim().length < 10) {
      next.message = "Add a short note about your project (at least 10 characters).";
    }
    return next;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitState === "submitting") return;

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitState("submitting");
    setSubmitError("");

    if (!WEB3FORMS_ACCESS_KEY) {
      setSubmitError(
        "The contact form isn’t connected yet. Nothing was lost—send it via email or copy it below."
      );
      setSubmitState("error");
      return;
    }

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: name.trim(),
          email: email.trim(),
          replyto: email.trim(),
          service: serviceLabel,
          timeline,
          message: message.trim(),
          subject: activeService
            ? `Portfolio enquiry: ${activeService.title}`
            : "New portfolio enquiry",
          from_name: "Pawan Kushwaha Portfolio",
          botcheck,
        }),
      });

      const data = await response.json().catch(() => null);

      if (response.ok && data?.success) {
        setSubmittedInfo({
          name: name.trim(),
          email: email.trim(),
          serviceLabel,
          timeline,
        });
        setSubmitState("success");
        setName("");
        setEmail("");
        setTimeline(TIMELINES[0].id);
        setMessage("");
        setBotcheck(false);
        setErrors({});
      } else {
        setSubmitError(
          typeof data?.message === "string" && data.message.trim()
            ? data.message
            : "Couldn’t send your message right now."
        );
        setSubmitState("error");
      }
    } catch {
      setSubmitError("Couldn’t connect to the form service. Nothing was lost—send it via email or copy it below.");
      setSubmitState("error");
    }
  };

  const handleReset = () => {
    setSubmitState("idle");
    setSubmitError("");
    setSubmittedInfo(null);
  };

  const trimmedLength = message.trim().length;
  const briefReady = trimmedLength >= 10;
  const nameErrorId = `${formId}-name-err`;
  const emailErrorId = `${formId}-email-err`;
  const messageErrorId = `${formId}-message-err`;

  return (
    <section className="ct-section" id="contact" aria-labelledby="contact-heading">
      {/* Subtle ambient atmosphere & architectural reticle */}
      <div className="ct-atmosphere" aria-hidden="true">
        <div className="ct-aurora" />
        <div className="ct-grid-bg" />
        <svg className="ct-reticle" viewBox="0 0 820 820" fill="none">
          <circle cx="410" cy="410" r="395" stroke="currentColor" strokeWidth="1" strokeDasharray="3 10" />
          <circle cx="410" cy="410" r="290" stroke="currentColor" strokeWidth="1" strokeOpacity="0.65" />
          <circle cx="410" cy="410" r="185" stroke="currentColor" strokeWidth="1" strokeDasharray="10 14" strokeOpacity="0.45" />
          <line x1="410" y1="0" x2="410" y2="820" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.22" />
          <line x1="0" y1="410" x2="820" y2="410" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.22" />
          <circle cx="410" cy="120" r="3.5" fill="#08080a" fillOpacity="0.6" />
          <circle cx="700" cy="410" r="3" fill="#efece6" fillOpacity="0.7" />
        </svg>
      </div>

      <div className="container ct-container">
        {/* Top meta bar */}
        <ScrollReveal direction="up" distance={16} duration={0.45}>
          <div className="ct-meta-bar">
            <div className="section-tag ct-tag">06 / Contact</div>
            <div className="ct-status-group">
              <span className="ct-availability">
                <span className="ct-pulse-dot" aria-hidden="true" />
                Available for freelance
              </span>
              {istTime && (
                <span className="ct-clock" aria-label={`Local time in Bhopal: ${istTime} IST`}>
                  Bhopal, IN · {istTime} IST
                </span>
              )}
            </div>
          </div>
        </ScrollReveal>

        {/* Monumental editorial masthead */}
        <ScrollReveal direction="up" distance={26} duration={0.65} delay={0.06}>
          <div className="ct-masthead">
            <h2 className="ct-display-title" id="contact-heading">
              Let’s build something{" "}
              <span className="ct-display-accent">
                worth remembering<span className="ct-period">.</span>
              </span>
            </h2>
            <p className="ct-masthead-lead">
              Websites, apps, SaaS platforms, posters, brand identities, and social media —
              built with care alongside DevLinkHub.
            </p>
          </div>
        </ScrollReveal>

        {/* Architectural hairline split */}
        <div className="ct-workspace">
          {/* LEFT: Curated concierge index */}
          <ScrollReveal direction="up" distance={24} duration={0.6} delay={0.12} className="ct-rail-wrap">
            <aside className="ct-rail" aria-label="Direct contact and links">
              {/* Direct email spotlight */}
              <div className="ct-block">
                <div className="ct-label-row">
                  <span className="ct-label">Direct inbox</span>
                  <span className="ct-label-sub">Replies within 24 hrs</span>
                </div>
                <a href={`mailto:${EMAIL}`} className="ct-email-hero">
                  <span className="ct-email-text">{EMAIL}</span>
                  <ArrowUpRight className="ct-email-arrow" aria-hidden="true" />
                </a>
                <div className="ct-email-utils">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`ct-util-btn ${copyStatus === "copied" ? "is-copied" : ""}`}
                    aria-label="Copy email address"
                  >
                    {copyStatus === "copied" ? (
                      <Check size={14} aria-hidden="true" />
                    ) : (
                      <Copy size={14} aria-hidden="true" />
                    )}
                    <span>{copyStatus === "copied" ? "Copied to clipboard" : "Copy address"}</span>
                  </button>
                  <a href={`mailto:${EMAIL}`} className="ct-util-btn">
                    <Mail size={14} aria-hidden="true" />
                    <span>Open mail app</span>
                  </a>
                </div>
                {copyStatus === "error" && (
                  <p className="ct-inline-error" role="status">
                    Select the email address above to copy it manually.
                  </p>
                )}
              </div>

              {/* Quiet 3-step studio process */}
              <div className="ct-block">
                <span className="ct-label">What happens next</span>
                <ol className="ct-process">
                  {PROCESS_STEPS.map((step) => (
                    <li key={step.num}>
                      <span className="ct-process-num">{step.num}</span>
                      <div>
                        <h3>{step.title}</h3>
                        <p>{step.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Editorial link directory */}
              <div className="ct-block ct-block-last">
                <div className="ct-label-row">
                  <span className="ct-label">Directory</span>
                  <a href="#services" className="ct-services-link">
                    Explore services ↑
                  </a>
                </div>
                <ul className="ct-directory">
                  {DIRECTORY_LINKS.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        download={item.download}
                        className="ct-dir-row"
                      >
                        <span className="ct-dir-name">{item.label}</span>
                        <span className="ct-dir-meta">{item.meta}</span>
                        {item.isDownload ? (
                          <ArrowDownToLine size={15} className="ct-dir-icon" aria-hidden="true" />
                        ) : (
                          <ArrowUpRight size={15} className="ct-dir-icon" aria-hidden="true" />
                        )}
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="ct-profiles" aria-label="Coding and certification profiles">
                  {PROFILE_LINKS.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ct-profile-link"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </aside>
          </ScrollReveal>

          {/* RIGHT: Architectural project brief sheet */}
          <ScrollReveal direction="up" distance={26} duration={0.65} delay={0.16} className="ct-sheet-wrap">
            <div
              className="ct-sheet"
              ref={sheetRef}
              onPointerMove={handleSheetPointerMove}
            >
              {/* Subtle corner registration marks */}
              <span className="ct-corner ct-corner-tl" aria-hidden="true" />
              <span className="ct-corner ct-corner-tr" aria-hidden="true" />
              <span className="ct-corner ct-corner-bl" aria-hidden="true" />
              <span className="ct-corner ct-corner-br" aria-hidden="true" />

              <div className="ct-sheet-head">
                <span className="ct-sheet-title">Project brief</span>
                <span className="ct-sheet-code">
                  {submitState === "success" ? "RECEIVED" : `${activeTopicCode} · ${serviceLabel.toUpperCase()}`}
                </span>
              </div>

              <AnimatePresence mode="wait">
                {submitState === "success" && submittedInfo ? (
                  <motion.div
                    key="success"
                    className="ct-success"
                    role="status"
                    aria-live="polite"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="ct-check-ring" aria-hidden="true">
                      <svg viewBox="0 0 52 52" fill="none">
                        <motion.circle
                          cx="26"
                          cy="26"
                          r="23"
                          stroke="#5b6cff"
                          strokeWidth="1.75"
                          initial={{ pathLength: 0, opacity: 0.4 }}
                          animate={{ pathLength: 1, opacity: 1 }}
                          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                        />
                        <motion.path
                          d="M16 26.5L23 33.5L36.5 19"
                          stroke="#efece6"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.42, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        />
                      </svg>
                    </div>

                    <h3>Got it, {submittedInfo.name}.</h3>
                    <p className="ct-success-copy">
                      Your message is in my inbox. I’ll review it and reply directly to{" "}
                      <strong>{submittedInfo.email}</strong> within 24 hours.
                    </p>

                    <dl className="ct-receipt">
                      <div>
                        <dt>Topic</dt>
                        <dd>{submittedInfo.serviceLabel}</dd>
                      </div>
                      <div>
                        <dt>Timeline</dt>
                        <dd>{submittedInfo.timeline}</dd>
                      </div>
                      <div>
                        <dt>Reply address</dt>
                        <dd>{submittedInfo.email}</dd>
                      </div>
                    </dl>

                    <div className="ct-success-actions">
                      <button type="button" onClick={handleReset} className="ct-submit-btn">
                        <span className="ct-submit-label">Send another note</span>
                        <ArrowUpRight size={17} aria-hidden="true" />
                      </button>
                      <button type="button" onClick={handleCopyEmail} className="ct-util-btn">
                        {copyStatus === "copied" ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                        <span>{copyStatus === "copied" ? "Email copied" : "Copy email"}</span>
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    className="ct-form"
                    onSubmit={handleSubmit}
                    noValidate
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {/* Web3Forms honeypot */}
                    <input
                      type="checkbox"
                      name="botcheck"
                      checked={botcheck}
                      onChange={(event) => setBotcheck(event.target.checked)}
                      tabIndex={-1}
                      autoComplete="off"
                      className="ct-honeypot"
                      aria-hidden="true"
                    />

                    {/* 01 / Topic grid */}
                    <fieldset className="ct-field-block ct-fieldset">
                      <legend className="ct-step-label">
                        <span>01</span> What are we making?
                      </legend>
                      <div className="ct-topic-grid">
                        {SERVICES.map((service, index) => {
                          const active = selectedService === service.slug;
                          return (
                            <button
                              key={service.slug}
                              type="button"
                              className={`ct-topic-item ${active ? "is-active" : ""}`}
                              aria-pressed={active}
                              onClick={() => setSelectedService(service.slug)}
                            >
                              <span className="ct-topic-num">{formatNumber(index + 1)}</span>
                              <span className="ct-topic-name">{service.title}</span>
                              <span className="ct-topic-dot" aria-hidden="true" />
                            </button>
                          );
                        })}
                        <button
                          type="button"
                          className={`ct-topic-item ct-topic-wide ${selectedService === GENERAL_TOPIC ? "is-active" : ""}`}
                          aria-pressed={selectedService === GENERAL_TOPIC}
                          onClick={() => setSelectedService(GENERAL_TOPIC)}
                        >
                          <span className="ct-topic-num">{formatNumber(SERVICES.length + 1)}</span>
                          <span className="ct-topic-name">Something else</span>
                          <span className="ct-topic-dot" aria-hidden="true" />
                        </button>
                      </div>
                    </fieldset>

                    {/* 02 / Identity underline inputs */}
                    <div className="ct-field-block">
                      <p className="ct-step-label" aria-hidden="true">
                        <span>02</span> About you
                      </p>
                      <div className="ct-input-row">
                        <div className={`ct-line-field ${errors.name ? "has-error" : ""}`}>
                          <label htmlFor={`${formId}-name`}>Your name</label>
                          <input
                            id={`${formId}-name`}
                            name="name"
                            type="text"
                            autoComplete="name"
                            placeholder="Rohan Mehta"
                            value={name}
                            onChange={(event) => {
                              setName(event.target.value);
                              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                            }}
                            aria-invalid={Boolean(errors.name)}
                            aria-describedby={errors.name ? nameErrorId : undefined}
                          />
                          <span className="ct-focus-bar" aria-hidden="true" />
                          {errors.name && (
                            <span id={nameErrorId} className="ct-error-text" role="alert">
                              {errors.name}
                            </span>
                          )}
                        </div>

                        <div className={`ct-line-field ${errors.email ? "has-error" : ""}`}>
                          <label htmlFor={`${formId}-email`}>Email address</label>
                          <input
                            id={`${formId}-email`}
                            name="email"
                            type="email"
                            autoComplete="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(event) => {
                              setEmail(event.target.value);
                              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                            }}
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? emailErrorId : undefined}
                          />
                          <span className="ct-focus-bar" aria-hidden="true" />
                          {errors.email && (
                            <span id={emailErrorId} className="ct-error-text" role="alert">
                              {errors.email}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* 03 / Sliding segmented timeline */}
                    <fieldset className="ct-field-block ct-fieldset">
                      <legend className="ct-step-label">
                        <span>03</span> Ideal timeline <em>(optional)</em>
                      </legend>
                      <div className="ct-segment">
                        {TIMELINES.map((item) => {
                          const active = timeline === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              className={`ct-segment-btn ${active ? "is-active" : ""}`}
                              aria-pressed={active}
                              onClick={() => setTimeline(item.id)}
                            >
                              {active && (
                                <motion.span
                                  layoutId="contact-timeline-indicator"
                                  className="ct-segment-pill"
                                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                                  aria-hidden="true"
                                />
                              )}
                              <span className="ct-segment-label">{item.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    {/* 04 / Brief textarea */}
                    <div className="ct-field-block">
                      <div className="ct-brief-label-row">
                        <label htmlFor={`${formId}-message`} className="ct-step-label">
                          <span>04</span> The brief
                        </label>
                        <span className={`ct-char-state ${briefReady ? "is-ready" : ""}`}>
                          {briefReady ? "Ready to send" : `${trimmedLength} / 10 min`}
                        </span>
                      </div>
                      <div className={`ct-line-field ${errors.message ? "has-error" : ""}`}>
                        <textarea
                          id={`${formId}-message`}
                          name="message"
                          rows={4}
                          placeholder={messagePlaceholder}
                          value={message}
                          onChange={(event) => {
                            setMessage(event.target.value);
                            if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                          }}
                          aria-invalid={Boolean(errors.message)}
                          aria-describedby={errors.message ? messageErrorId : undefined}
                        />
                        <span className="ct-focus-bar" aria-hidden="true" />
                        {errors.message && (
                          <span id={messageErrorId} className="ct-error-text" role="alert">
                            {errors.message}
                          </span>
                        )}
                      </div>
                    </div>

                    {submitState === "error" && (
                      <div className="ct-alert" role="alert">
                        <AlertCircle size={17} aria-hidden="true" />
                        <div>
                          <p>{submitError}</p>
                          <div className="ct-alert-actions">
                            <a href={mailtoDraftHref} className="ct-alert-link">
                              Open pre-filled email <ArrowUpRight size={13} aria-hidden="true" />
                            </a>
                            <button type="button" onClick={handleCopyBrief} className="ct-alert-link">
                              {briefCopyStatus === "copied" ? "Brief copied" : "Copy brief"}
                            </button>
                          </div>
                          {briefCopyStatus === "error" && (
                            <p className="ct-alert-note">Select your message above to copy it manually.</p>
                          )}
                        </div>
                      </div>
                    )}

                    <div className="ct-submit-bar">
                      <button
                        type="submit"
                        className="ct-submit-btn"
                        disabled={submitState === "submitting"}
                        aria-busy={submitState === "submitting"}
                      >
                        {submitState === "submitting" ? (
                          <>
                            <Loader2 size={17} className="ct-spin" aria-hidden="true" />
                            <span className="ct-submit-label">Sending brief…</span>
                          </>
                        ) : (
                          <>
                            <span className="ct-submit-label">Send brief</span>
                            <ArrowUpRight size={18} className="ct-submit-arrow" aria-hidden="true" />
                          </>
                        )}
                      </button>

                      <div className="ct-submit-side">
                        <a href={mailtoDraftHref} className="ct-draft-link">
                          Open as email draft <ArrowUpRight size={13} aria-hidden="true" />
                        </a>
                        <span className="ct-privacy-note">Direct to Pawan’s inbox</span>
                      </div>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Floating confirmation toast */}
      <div className={`ct-toast ${copyStatus === "copied" ? "show" : ""}`} role="status">
        {copyStatus === "copied" && "Email copied to clipboard"}
      </div>

      <style>{`
        .ct-section {
          position: relative;
          overflow: hidden;
          scroll-margin-top: 3.5rem;
          padding: clamp(4.5rem, 10vh, 9rem) 0 clamp(3.5rem, 8vh, 6.5rem);
          background:
            radial-gradient(ellipse 75% 55% at 12% 8%, rgba(255, 255, 255, 0.14), transparent 58%),
            radial-gradient(ellipse 70% 60% at 88% 92%, rgba(36, 48, 178, 0.48), transparent 64%),
            var(--accent);
          color: var(--ink);
          border-top: 1px solid rgba(8, 8, 10, 0.16);
        }

        .ct-atmosphere {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .ct-aurora {
          position: absolute;
          width: clamp(420px, 55vw, 860px);
          height: clamp(420px, 55vw, 860px);
          right: -12%;
          bottom: -24%;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(255, 255, 255, 0.18), rgba(45, 58, 198, 0.12) 48%, transparent 72%);
          filter: blur(70px);
        }

        .ct-grid-bg {
          position: absolute;
          inset: 0;
          background-size: 72px 72px;
          background-image:
            linear-gradient(to right, rgba(8, 8, 10, 0.055) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(8, 8, 10, 0.055) 1px, transparent 1px);
          mask-image: radial-gradient(ellipse 85% 75% at 52% 45%, #000 22%, transparent 92%);
          -webkit-mask-image: radial-gradient(ellipse 85% 75% at 52% 45%, #000 22%, transparent 92%);
        }

        .ct-reticle {
          position: absolute;
          width: 760px;
          height: 760px;
          right: -180px;
          top: -220px;
          color: rgba(8, 8, 10, 0.24);
          opacity: 0.65;
          animation: ctSpin 140s linear infinite;
        }

        @keyframes ctSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .ct-container {
          position: relative;
          z-index: 2;
        }

        /* Top meta bar */
        .ct-meta-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
          margin-bottom: clamp(2rem, 4vh, 3.25rem);
        }

        .ct-tag {
          margin-bottom: 0;
          color: var(--ink);
          font-weight: 600;
        }

        .ct-tag::after {
          background: rgba(8, 8, 10, 0.34);
        }

        .ct-status-group {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.65rem 1.25rem;
          font-family: var(--font-mono);
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }

        .ct-availability {
          display: inline-flex;
          align-items: center;
          gap: 0.55rem;
          color: var(--ink);
        }

        .ct-pulse-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #062e17;
          box-shadow: 0 0 0 0 rgba(6, 46, 23, 0.45);
          animation: ctPulse 2.4s ease-out infinite;
        }

        @keyframes ctPulse {
          0% { box-shadow: 0 0 0 0 rgba(6, 46, 23, 0.42); }
          70% { box-shadow: 0 0 0 8px rgba(6, 46, 23, 0); }
          100% { box-shadow: 0 0 0 0 rgba(6, 46, 23, 0); }
        }

        .ct-clock {
          color: rgba(8, 8, 10, 0.85);
          padding-left: 1.25rem;
          border-left: 1px solid rgba(8, 8, 10, 0.28);
        }

        /* Monumental masthead */
        .ct-masthead {
          display: grid;
          grid-template-columns: minmax(0, 1.55fr) minmax(0, 0.65fr);
          align-items: end;
          gap: clamp(1.25rem, 3vw, 3rem);
          padding-bottom: clamp(2.5rem, 5vh, 4rem);
          border-bottom: 1px solid rgba(8, 8, 10, 0.2);
          margin-bottom: clamp(2.5rem, 5vh, 4rem);
        }

        .ct-display-title {
          font-family: var(--font-display);
          font-weight: 800;
          font-size: clamp(2.6rem, 6.4vw, 6.2rem);
          line-height: 0.92;
          letter-spacing: -0.045em;
          color: var(--ink);
          text-wrap: balance;
        }

        .ct-display-accent {
          display: block;
          color: var(--bone);
        }

        .ct-period {
          color: var(--ink);
        }

        .ct-masthead-lead {
          color: rgba(8, 8, 10, 0.88);
          font-size: 0.98rem;
          font-weight: 500;
          line-height: 1.65;
          max-width: 34ch;
          justify-self: end;
          padding-bottom: 0.4rem;
        }

        /* Two-column editorial workspace */
        .ct-workspace {
          display: grid;
          grid-template-columns: minmax(0, 0.88fr) minmax(0, 1.12fr);
          gap: clamp(2.5rem, 5vw, 5.25rem);
          align-items: start;
        }

        .ct-rail-wrap,
        .ct-sheet-wrap {
          width: 100%;
          min-width: 0;
        }

        .ct-rail {
          display: flex;
          flex-direction: column;
        }

        .ct-block {
          padding-bottom: 2.25rem;
          margin-bottom: 2.25rem;
          border-bottom: 1px solid rgba(8, 8, 10, 0.18);
        }

        .ct-block-last {
          padding-bottom: 0;
          margin-bottom: 0;
          border-bottom: 0;
        }

        .ct-label-row {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 1rem;
          margin-bottom: 0.9rem;
        }

        .ct-label {
          display: block;
          font-family: var(--font-mono);
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(8, 8, 10, 0.76);
        }

        .ct-label-sub {
          font-family: var(--font-mono);
          font-size: 0.68rem;
          font-weight: 600;
          color: var(--ink);
          letter-spacing: 0.04em;
        }

        .ct-email-hero {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          padding-bottom: 0.55rem;
          border-bottom: 1px solid rgba(8, 8, 10, 0.34);
          color: var(--ink);
          margin-bottom: 1.1rem;
          transition: border-color 0.25s ease, color 0.25s ease;
        }

        .ct-email-text {
          font-family: var(--font-display);
          font-weight: 800;
          font-size: clamp(1.15rem, 2.05vw, 1.72rem);
          letter-spacing: -0.025em;
          line-height: 1.2;
          overflow-wrap: anywhere;
        }

        .ct-email-arrow {
          flex: none;
          width: 1.25rem;
          height: 1.25rem;
          color: var(--ink);
          transition: transform 0.25s var(--ease-out);
        }

        .ct-email-hero:hover {
          color: #000000;
          border-color: var(--ink);
        }

        .ct-email-hero:hover .ct-email-arrow {
          transform: translate(3px, -3px);
        }

        .ct-email-utils {
          display: flex;
          flex-wrap: wrap;
          gap: 0.6rem;
        }

        .ct-rail .ct-util-btn {
          border-color: rgba(8, 8, 10, 0.34);
          background: rgba(8, 8, 10, 0.07);
          color: var(--ink);
          font-weight: 600;
        }

        .ct-rail .ct-util-btn:hover {
          border-color: var(--ink);
          background: var(--ink);
          color: var(--bone);
        }

        .ct-rail .ct-util-btn.is-copied {
          border-color: #072b16;
          background: #072b16;
          color: #b8f5ce;
        }

        .ct-util-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          min-height: 38px;
          padding: 0.45rem 0.9rem;
          border-radius: 999px;
          border: 1px solid var(--hairline-strong);
          background: rgba(255, 255, 255, 0.02);
          color: #c8c8d2;
          font-family: var(--font-mono);
          font-size: 0.7rem;
          letter-spacing: 0.04em;
          transition: border-color 0.2s ease, color 0.2s ease, background 0.2s ease;
        }

        .ct-util-btn:hover {
          border-color: var(--accent);
          background: rgba(91, 108, 255, 0.1);
          color: #ffffff;
        }

        .ct-util-btn.is-copied {
          border-color: rgba(76, 230, 139, 0.45);
          background: rgba(76, 230, 139, 0.1);
          color: #9ff7c1;
        }

        .ct-inline-error {
          margin-top: 0.65rem;
          font-size: 0.82rem;
          font-weight: 600;
          color: var(--ink);
        }

        /* Quiet 3-step studio process */
        .ct-process {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 1.1rem;
          margin-top: 1rem;
        }

        .ct-process li {
          display: grid;
          grid-template-columns: 2.1rem 1fr;
          align-items: baseline;
          gap: 0.35rem;
        }

        .ct-process-num {
          font-family: var(--font-mono);
          font-size: 0.68rem;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: 0.06em;
        }

        .ct-process h3 {
          font-family: var(--font-body);
          font-size: 0.96rem;
          font-weight: 700;
          color: var(--ink);
          margin-bottom: 0.15rem;
        }

        .ct-process p {
          font-size: 0.88rem;
          font-weight: 500;
          color: rgba(8, 8, 10, 0.85);
          line-height: 1.5;
        }

        /* Editorial Directory */
        .ct-services-link {
          font-family: var(--font-mono);
          font-size: 0.68rem;
          font-weight: 600;
          color: var(--ink);
          letter-spacing: 0.05em;
          text-decoration: underline;
          text-decoration-color: rgba(8, 8, 10, 0.35);
          text-underline-offset: 0.25rem;
          transition: text-decoration-color 0.2s ease, opacity 0.2s ease;
        }

        .ct-services-link:hover {
          text-decoration-color: var(--ink);
          opacity: 0.8;
        }

        .ct-directory {
          list-style: none;
          border-top: 1px solid rgba(8, 8, 10, 0.2);
        }

        .ct-dir-row {
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto auto;
          align-items: center;
          gap: 0.85rem;
          padding: 0.95rem 0.25rem;
          border-bottom: 1px solid rgba(8, 8, 10, 0.2);
          transition: padding-left 0.25s var(--ease-out), border-color 0.25s ease, color 0.25s ease;
        }

        .ct-dir-name {
          font-family: var(--font-display);
          font-size: 1.08rem;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: var(--ink);
        }

        .ct-dir-meta {
          font-family: var(--font-mono);
          font-size: 0.68rem;
          font-weight: 500;
          color: rgba(8, 8, 10, 0.78);
          letter-spacing: 0.02em;
        }

        .ct-dir-icon {
          color: var(--ink);
          transition: color 0.25s ease, transform 0.25s var(--ease-out);
        }

        .ct-dir-row:hover {
          padding-left: 0.55rem;
          border-color: var(--ink);
        }

        .ct-dir-row:hover .ct-dir-name {
          color: #000000;
        }

        .ct-dir-row:hover .ct-dir-meta,
        .ct-dir-row:hover .ct-dir-icon {
          color: #000000;
        }

        .ct-dir-row:hover .ct-dir-icon {
          transform: translate(2px, -2px);
        }

        .ct-profiles {
          display: flex;
          flex-wrap: wrap;
          gap: 0.65rem 1.35rem;
          margin-top: 1.15rem;
        }

        .ct-profile-link {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          font-family: var(--font-mono);
          font-size: 0.72rem;
          font-weight: 600;
          color: rgba(8, 8, 10, 0.85);
          text-decoration: underline;
          text-decoration-color: rgba(8, 8, 10, 0.28);
          text-underline-offset: 0.25rem;
          transition: color 0.2s ease, text-decoration-color 0.2s ease;
        }

        .ct-profile-link:hover {
          color: #000000;
          text-decoration-color: #000000;
        }

        /* Right: Architectural Enquiry Sheet */
        .ct-sheet {
          position: relative;
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 1.25rem;
          padding: clamp(1.5rem, 3.2vw, 2.75rem);
          background:
            radial-gradient(460px circle at var(--mx, 85%) var(--my, 12%), rgba(91, 108, 255, 0.11), transparent 55%),
            linear-gradient(160deg, #12131c, #08080c 72%);
          color: var(--bone);
          box-shadow: 0 40px 90px rgba(8, 10, 28, 0.44), inset 0 1px 0 rgba(255, 255, 255, 0.06);
        }

        /* Subtle corner registration ticks */
        .ct-corner {
          position: absolute;
          width: 10px;
          height: 10px;
          pointer-events: none;
          border-color: rgba(148, 163, 255, 0.48);
          border-style: solid;
          border-width: 0;
        }
        .ct-corner-tl { top: 10px; left: 10px; border-top-width: 1px; border-left-width: 1px; border-top-left-radius: 4px; }
        .ct-corner-tr { top: 10px; right: 10px; border-top-width: 1px; border-right-width: 1px; border-top-right-radius: 4px; }
        .ct-corner-bl { bottom: 10px; left: 10px; border-bottom-width: 1px; border-left-width: 1px; border-bottom-left-radius: 4px; }
        .ct-corner-br { bottom: 10px; right: 10px; border-bottom-width: 1px; border-right-width: 1px; border-bottom-right-radius: 4px; }

        .ct-sheet-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          padding-bottom: 1.25rem;
          margin-bottom: 1.85rem;
          border-bottom: 1px solid var(--hairline);
        }

        .ct-sheet-title {
          font-family: var(--font-display);
          font-weight: 700;
          font-size: 1.25rem;
          letter-spacing: -0.02em;
          color: var(--bone);
        }

        .ct-sheet-code {
          font-family: var(--font-mono);
          font-size: 0.65rem;
          letter-spacing: 0.09em;
          color: #9aa8ff;
          text-align: right;
        }

        .ct-form {
          display: flex;
          flex-direction: column;
          gap: 1.85rem;
        }

        .ct-honeypot {
          position: absolute;
          left: -9999px;
          width: 1px;
          height: 1px;
          opacity: 0;
          pointer-events: none;
        }

        .ct-fieldset {
          border: 0;
          padding: 0;
          margin: 0;
          min-width: 0;
        }

        .ct-field-block {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .ct-step-label {
          display: flex;
          align-items: center;
          gap: 0.55rem;
          font-family: var(--font-mono);
          font-size: 0.7rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #c8c8d4;
        }

        .ct-step-label > span {
          color: var(--accent);
          font-weight: 600;
        }

        .ct-step-label em {
          font-style: normal;
          text-transform: none;
          letter-spacing: 0;
          color: var(--muted-gray);
        }

        /* 01 / Topic index grid */
        .ct-topic-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0.5rem;
        }

        .ct-topic-item {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          min-height: 44px;
          padding: 0.65rem 0.85rem;
          border: 1px solid rgba(239, 236, 230, 0.1);
          border-radius: 0.65rem;
          background: rgba(255, 255, 255, 0.015);
          text-align: left;
          color: #b9b9c6;
          transition: border-color 0.2s ease, background 0.2s ease, color 0.2s ease;
        }

        .ct-topic-wide {
          grid-column: 1 / -1;
        }

        .ct-topic-num {
          font-family: var(--font-mono);
          font-size: 0.64rem;
          color: var(--muted-gray);
          flex: none;
        }

        .ct-topic-name {
          font-size: 0.86rem;
          font-weight: 500;
          line-height: 1.25;
          flex: 1;
        }

        .ct-topic-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          border: 1px solid rgba(239, 236, 230, 0.25);
          flex: none;
          transition: background 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
        }

        .ct-topic-item:hover {
          border-color: rgba(148, 163, 255, 0.42);
          background: rgba(91, 108, 255, 0.05);
          color: var(--bone);
        }

        .ct-topic-item.is-active {
          border-color: var(--accent);
          background: rgba(91, 108, 255, 0.13);
          color: #ffffff;
        }

        .ct-topic-item.is-active .ct-topic-num {
          color: #9aa8ff;
        }

        .ct-topic-item.is-active .ct-topic-dot {
          background: var(--accent);
          border-color: var(--accent);
          box-shadow: 0 0 10px rgba(91, 108, 255, 0.8);
        }

        /* 02 & 04 / Architectural underline inputs */
        .ct-input-row {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.5rem;
        }

        .ct-line-field {
          position: relative;
          display: flex;
          flex-direction: column;
        }

        .ct-line-field label {
          font-size: 0.8rem;
          font-weight: 500;
          color: #9d9dab;
          margin-bottom: 0.25rem;
          transition: color 0.2s ease;
        }

        .ct-line-field:focus-within label {
          color: #9aa8ff;
        }

        .ct-line-field input,
        .ct-line-field textarea {
          width: 100%;
          border: 0;
          border-bottom: 1px solid rgba(239, 236, 230, 0.2);
          border-radius: 0;
          background: transparent;
          color: var(--bone);
          padding: 0.65rem 0 0.7rem;
          font-family: var(--font-body);
          font-size: 1rem;
          line-height: 1.55;
          transition: border-color 0.25s ease;
        }

        .ct-line-field textarea {
          resize: vertical;
          min-height: 108px;
        }

        .ct-line-field input::placeholder,
        .ct-line-field textarea::placeholder {
          color: #6f6f7d;
        }

        .ct-line-field input:focus,
        .ct-line-field textarea:focus {
          outline: none;
        }

        /* Preserve dark look for browser autofill */
        .ct-line-field input:-webkit-autofill,
        .ct-line-field input:-webkit-autofill:hover,
        .ct-line-field input:-webkit-autofill:focus {
          -webkit-text-fill-color: #efece6;
          -webkit-box-shadow: 0 0 0 1000px #101118 inset;
          caret-color: #efece6;
        }

        .ct-focus-bar {
          position: relative;
          height: 2px;
          margin-top: -1px;
          background: var(--accent);
          transform: scaleX(0);
          transform-origin: left center;
          transition: transform 0.35s var(--ease-out);
          pointer-events: none;
        }

        .ct-line-field:focus-within .ct-focus-bar {
          transform: scaleX(1);
        }

        .ct-line-field.has-error input,
        .ct-line-field.has-error textarea {
          border-bottom-color: rgba(255, 130, 130, 0.7);
        }

        .ct-line-field.has-error .ct-focus-bar {
          background: #ff8c8c;
        }

        .ct-error-text {
          margin-top: 0.4rem;
          color: #ffabab;
          font-size: 0.78rem;
        }

        /* 03 / Sliding segmented control */
        .ct-segment {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 0.25rem;
          padding: 0.28rem;
          border-radius: 0.75rem;
          border: 1px solid var(--hairline);
          background: rgba(0, 0, 0, 0.32);
        }

        .ct-segment-btn {
          position: relative;
          min-height: 38px;
          padding: 0.45rem 0.5rem;
          border-radius: 0.52rem;
          color: #9b9ba8;
          font-family: var(--font-mono);
          font-size: 0.71rem;
          letter-spacing: 0.02em;
          transition: color 0.2s ease;
        }

        .ct-segment-btn:hover {
          color: var(--bone);
        }

        .ct-segment-btn.is-active {
          color: #ffffff;
        }

        .ct-segment-pill {
          position: absolute;
          inset: 0;
          border-radius: 0.52rem;
          background: var(--accent);
          box-shadow: 0 4px 16px rgba(91, 108, 255, 0.42);
        }

        .ct-segment-label {
          position: relative;
          z-index: 1;
        }

        /* 04 / Brief label row */
        .ct-brief-label-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
        }

        .ct-char-state {
          font-family: var(--font-mono);
          font-size: 0.65rem;
          letter-spacing: 0.05em;
          color: var(--muted-gray);
          transition: color 0.2s ease;
        }

        .ct-char-state.is-ready {
          color: #9aa8ff;
        }

        /* Error banner */
        .ct-alert {
          display: flex;
          align-items: flex-start;
          gap: 0.7rem;
          padding: 0.9rem 1rem;
          border-radius: 0.75rem;
          background: rgba(255, 110, 110, 0.08);
          border: 1px solid rgba(255, 140, 140, 0.32);
          color: #ffd5d5;
          font-size: 0.87rem;
          line-height: 1.5;
        }

        .ct-alert > svg {
          flex: none;
          margin-top: 0.15rem;
          color: #ff9c9c;
        }

        .ct-alert-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.85rem;
          margin-top: 0.5rem;
        }

        .ct-alert-link {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          font-family: var(--font-mono);
          font-size: 0.73rem;
          font-weight: 600;
          color: #ffffff;
          text-decoration: underline;
          text-underline-offset: 0.25rem;
        }

        .ct-alert-note {
          margin-top: 0.4rem;
          font-size: 0.76rem;
          color: #ffcccc;
        }

        /* Submit bar with magnetic sweep fill */
        .ct-submit-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem 1.5rem;
          padding-top: 0.4rem;
        }

        .ct-submit-btn {
          position: relative;
          overflow: hidden;
          isolation: isolate;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.6rem;
          min-height: 52px;
          padding: 0.9rem 2rem;
          border-radius: 999px;
          background: var(--bone);
          color: var(--ink);
          font-family: var(--font-body);
          font-weight: 700;
          font-size: 0.98rem;
          letter-spacing: -0.01em;
          transition: color 0.3s var(--ease-out), transform 0.25s var(--ease-out), opacity 0.2s ease;
        }

        .ct-submit-btn::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          background: var(--accent);
          transform: translateX(-101%);
          transition: transform 0.42s var(--ease-out);
        }

        .ct-submit-btn:hover:not(:disabled) {
          color: #ffffff;
          transform: translateY(-2px);
        }

        .ct-submit-btn:hover:not(:disabled)::before {
          transform: translateX(0);
        }

        .ct-submit-btn:hover:not(:disabled) .ct-submit-arrow {
          transform: translate(3px, -3px);
        }

        .ct-submit-btn:disabled {
          opacity: 0.72;
          cursor: wait;
        }

        .ct-submit-arrow {
          transition: transform 0.3s var(--ease-out);
        }

        .ct-submit-side {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 0.2rem;
        }

        .ct-draft-link {
          display: inline-flex;
          align-items: center;
          gap: 0.28rem;
          font-family: var(--font-mono);
          font-size: 0.72rem;
          color: #c2c8ff;
          transition: color 0.2s ease;
        }

        .ct-draft-link:hover {
          color: #ffffff;
          text-decoration: underline;
          text-underline-offset: 0.25rem;
        }

        .ct-privacy-note {
          font-family: var(--font-mono);
          font-size: 0.64rem;
          color: var(--muted-gray);
          letter-spacing: 0.04em;
        }

        .ct-spin {
          animation: ctSpin 0.9s linear infinite;
        }

        /* Cinematic success state */
        .ct-success {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 1.15rem;
          padding: 1rem 0 0.5rem;
        }

        .ct-check-ring {
          width: 3.4rem;
          height: 3.4rem;
        }

        .ct-check-ring svg {
          width: 100%;
          height: 100%;
        }

        .ct-success h3 {
          font-family: var(--font-display);
          font-size: clamp(1.85rem, 3vw, 2.5rem);
          font-weight: 800;
          letter-spacing: -0.03em;
          color: var(--bone);
          line-height: 1.05;
        }

        .ct-success-copy {
          color: #bcbcc8;
          font-size: 1rem;
          line-height: 1.65;
          max-width: 44ch;
        }

        .ct-success-copy strong {
          color: #ffffff;
          font-weight: 600;
        }

        .ct-receipt {
          width: 100%;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1rem;
          padding: 1.1rem 0;
          border-block: 1px solid var(--hairline);
        }

        .ct-receipt dt {
          font-family: var(--font-mono);
          font-size: 0.64rem;
          letter-spacing: 0.09em;
          text-transform: uppercase;
          color: var(--muted-gray);
          margin-bottom: 0.25rem;
        }

        .ct-receipt dd {
          font-size: 0.88rem;
          font-weight: 500;
          color: var(--bone);
          overflow-wrap: anywhere;
        }

        .ct-success-actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.85rem;
          padding-top: 0.35rem;
        }

        /* Focus visibility inside section */
        .ct-section :is(a, button):focus-visible {
          outline: 2px solid var(--ink);
          outline-offset: 3px;
        }

        .ct-sheet :is(a, button):focus-visible {
          outline: 2px solid #9aa8ff;
          outline-offset: 3px;
        }

        /* Toast */
        .ct-toast {
          position: fixed;
          bottom: 2rem;
          right: 2rem;
          background: #12131c;
          color: var(--bone);
          border: 1px solid rgba(91, 108, 255, 0.55);
          padding: 0.85rem 1.45rem;
          border-radius: 999px;
          font-family: var(--font-mono);
          font-size: 0.78rem;
          box-shadow: 0 18px 36px rgba(0, 0, 0, 0.65);
          transform: translateY(150%);
          opacity: 0;
          transition: transform 0.35s var(--ease-spring), opacity 0.35s;
          z-index: 10005;
          pointer-events: none;
        }

        .ct-toast.show {
          transform: translateY(0);
          opacity: 1;
        }

        @media (max-width: 980px) {
          .ct-masthead {
            grid-template-columns: minmax(0, 1fr);
            gap: 1.25rem;
          }
          .ct-masthead-lead {
            justify-self: start;
            max-width: 52ch;
          }
          .ct-workspace {
            grid-template-columns: minmax(0, 1fr);
            gap: 2.75rem;
          }
        }

        @media (max-width: 640px) {
          .ct-clock {
            padding-left: 0;
            border-left: 0;
          }
          .ct-display-title {
            font-size: clamp(2.15rem, 9.5vw, 3.35rem);
            line-height: 0.96;
          }
          .ct-topic-grid,
          .ct-input-row,
          .ct-receipt {
            grid-template-columns: minmax(0, 1fr);
          }
          .ct-segment {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .ct-dir-row {
            grid-template-columns: minmax(0, 1fr) auto;
          }
          .ct-dir-meta {
            display: none;
          }
          .ct-submit-bar {
            flex-direction: column;
            align-items: stretch;
          }
          .ct-submit-btn {
            width: 100%;
          }
          .ct-submit-side {
            align-items: center;
          }
          .ct-toast {
            right: 50%;
            bottom: 1.5rem;
            transform: translateX(50%) translateY(150%);
            white-space: nowrap;
          }
          .ct-toast.show {
            transform: translateX(50%) translateY(0%);
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;
