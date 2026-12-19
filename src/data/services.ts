import { formatNumber, PROJECT_WEBSITES, type Project } from "./projects";

export interface ServiceWorkSample {
  title: string;
  category: string;
  description: string;
  projectId?: Project["id"];
  href?: string;
  website?: string;
  media?: {
    type: "image" | "video";
    src: string;
    alt?: string;
    poster?: string;
  };
}

export interface ServiceOffering {
  slug: string;
  title: string;
  summary: string;
  description: string;
  scopeTitle?: string;
  deliverables: [title: string, detail: string][];
  brief: string;
  work: ServiceWorkSample[];
}

// Store optional media in public/service-work/<service-slug>/ and add it to work.
// Example: { title: "Event poster", category: "Poster", description: "...",
//   media: { type: "image", src: "/service-work/poster-design/cover.webp", alt: "..." } }
const offerings: ServiceOffering[] = [
  {
    slug: "website-development",
    title: "Website development",
    summary: "Websites, landing pages and portals, plus redesigns, deployment and support.",
    description: "I build responsive websites, landing pages and web portals. If you already have a site, I can redesign it, fix frontend issues or handle updates and deployment.",
    scopeTitle: "What I offer",
    deliverables: [
      ["Landing Page Development", "Product, startup, and event landing pages."],
      ["Business Website Development", "Responsive websites for businesses and organizations."],
      ["Portfolio Website Development", "Personal websites for students, freelancers, and creators."],
      ["Event Website Development", "Event pages with schedules, speaker details, and registration links."],
      ["Admin Dashboards & Web Portals", "Custom interfaces for managing users, events, and content."],
      ["Website Redesign", "Improve an existing website’s layout, responsiveness, and usability."],
      ["Bug Fixes & UI Improvements", "Fix layout issues and improve the frontend experience."],
      ["Website Maintenance & Support", "Regular updates, content changes, backups, and routine fixes."],
      ["Website Deployment", "Publish the website and help configure its domain."],
    ],
    brief: "Tell me what you’d like to build or improve. If you already have a website, share the link and what you’d like to change.",
    work: [
      {
        title: "S.A. Enterprises",
        category: "Business website project",
        description: "A React website that introduces the company and its services to prospective customers.",
        website: PROJECT_WEBSITES["sa-enterprises"],
        projectId: "sa-enterprises",
      },
      {
        title: "DevLinkHub",
        category: "Community website",
        description: "A community website where students can find teammates, explore projects and join developer events.",
        website: PROJECT_WEBSITES.devlinkhub,
        projectId: "devlinkhub",
      },
      {
        title: "The Arrival X",
        category: "Creative & community website",
        description: "I worked on the website as part of my role as Creative & Digital Lead at The Arrival X.",
        website: PROJECT_WEBSITES["the-arrival-x"],
        media: { type: "image", src: "/service-work/website-development/arrival.svg", alt: "A layered X illustration for The Arrival X." },
      },
    ],
  },
  {
    slug: "app-development",
    title: "App development",
    summary: "Android and iOS apps, working prototypes and updates for existing apps.",
    description: "I build Android and iOS apps with React Native and Expo. I can turn your idea into a first version you can try on your phone, or add features and fix issues in an existing app.",
    scopeTitle: "What I offer",
    deliverables: [
      ["React Native & Expo App Development", "Build an app for Android and iOS using one shared codebase."],
      ["App MVP Development", "Turn a startup or project idea into a working first version you can test with users."],
      ["App UI Development", "Build screens and navigation so users can complete each task from start to finish."],
      ["API Integration", "Connect your app to your backend or existing APIs to send and receive data."],
      ["App Features & Improvements", "Add or improve login, user profiles, forms and audio playback controls."],
      ["Bug Fixing & App Maintenance", "Find and fix issues in an existing app and keep it up to date."],
    ],
    brief: "Tell me who the app is for, what it should do and whether you need Android, iOS or both. For an existing app, describe the feature or fix you need.",
    work: [
      {
        title: "Aura Music",
        category: "Music app · Prototype",
        description: "I built this music player with React Native and Expo. I’m exploring how notifications affect playback when the app is in the background.",
        projectId: "music-player",
      },
      {
        title: "S.A. Enterprises",
        category: "Business app · Private",
        description: "I built a mobile app alongside the S.A. Enterprises website. The app isn’t publicly available.",
        media: {
          type: "image",
          src: "/service-work/app-development/sa-enterprises.svg",
          alt: "Illustration of a phone with the S.A. Enterprises building motif.",
        },
      },
      {
        title: "MediSync",
        category: "Healthcare app",
        description: "Doctors, patients and caregivers can follow the same care plan. The app reads prescriptions, schedules medication reminders and alerts caregivers.",
        projectId: "medisync",
      },
      {
        title: "FasalSathii",
        category: "Farming app",
        description: "Farmers can check soil readings, scan crop photos for signs of disease and see mandi prices. The app also automates irrigation and sends fertiliser reminders.",
        projectId: "fasalsathii",
      },
      {
        title: "Vaitra",
        category: "Team prototype · Healthcare",
        description: "A team prototype for appointments, wait-time estimates and patient records.",
        projectId: "vaitra",
        media: { type: "image", src: "/vaitra.png", alt: "Vaitra registration page with hospital and department selection." },
      },
    ],
  },
  {
    slug: "saas-platforms",
    title: "SaaS platforms",
    summary: "Online products with customer accounts, team dashboards and admin tools.",
    description: "I build software that customers and teams use online. I map what each person should see and do, then connect those workspaces to the APIs and data behind the product.",
    deliverables: [
      ["Product prototypes", "A first version of your core customer workflow."],
      ["Accounts & roles", "Permissions for customers, team members and admins."],
      ["Dashboards", "Separate views for everyday tasks and administration."],
      ["Integrations", "APIs that connect your platform with other software."],
    ],
    brief: "Describe your product, the people who will use it and the workflow your first version needs to support.",
    work: [
      {
        title: "MediSync",
        category: "Healthcare platform",
        description: "A platform connecting doctors, patients and caregivers through prescriptions, reminders and follow-up alerts.",
        projectId: "medisync",
      },
      {
        title: "DevLinkHub Event Portal",
        category: "Role-specific workspaces · In design",
        description: "An event portal design with separate workspaces for administrators, organisers, evaluators, mentors and staff.",
        projectId: "devlinkhub-event-portal",
      },
    ],
  },
  {
    slug: "poster-design",
    title: "Posters & creative design",
    summary: "Event posters, social posts, carousels and editable Canva templates.",
    description: "I design posters and social graphics for events and campaigns using Affinity and Canva. A hackathon announcement, for example, can start with a poster and carry the same look through countdown stories and a recap carousel.",
    scopeTitle: "What I offer",
    deliverables: [
      ["Event Poster Design", "Posters for hackathons, workshops, meetups and event announcements."],
      ["Social Media Post Design", "Graphics for Instagram, LinkedIn and community posts."],
      ["Carousel Design", "Multi-slide posts for event recaps, announcements and educational content."],
      ["Instagram Story Creatives", "Stories for event reminders, countdowns and updates."],
      ["Campaign Design Sets", "A matching poster, social post, carousel cover and Instagram story for one campaign."],
      ["Platform Resizing", "One design resized for Instagram, LinkedIn and any other formats you need."],
      ["Editable Social Templates", "Reusable Canva templates with text and images you can edit yourself."],
    ],
    brief: "Share your message, logo and where you plan to post or print the design. Let me know which sizes you need and whether you’d like an editable Canva template.",
    work: [],
  },
  {
    slug: "social-media-management",
    title: "Social media management",
    summary: "Content planning, posts, carousels, captions, community and publishing.",
    description: "I plan monthly content, create posts, carousels and campaign stories, and write platform-ready captions with clear calls to action. I also help with event promotion, profile optimization, community engagement and scheduled publishing.",
    scopeTitle: "What I offer",
    deliverables: [
      ["Content Planning", "Monthly post ideas and a content calendar."],
      ["Post & Carousel Creation", "Branded post and carousel designs with captions and calls to action."],
      ["Stories & Campaign Creatives", "Stories for announcements, countdowns, reminders and recaps."],
      ["Event Promotion", "Content covering everything from event launch to post-event recaps."],
      ["Caption Writing", "Platform-tailored hooks, captions and calls to action."],
      ["Profile Optimization", "Bio, links, highlights and overall page presentation."],
      ["Community Management", "Comments, basic moderation and community engagement."],
      ["Scheduling & Publishing", "Planning, scheduling and publishing posts across your channels."],
    ],
    brief: "Share your social profiles, who you want to reach and how often you’d like to post. Let me know if you need event promotion, community management or publishing handled.",
    work: [],
  },
  {
    slug: "brand-identity",
    title: "Brand identity",
    summary: "Logos, color palettes, typography, brand kits, guidelines and website styling.",
    description: "I create a consistent visual identity from moodboard to launch, covering logo design, colors, typography and simple brand guidelines. I also put together social media brand kits and set website colors and UI elements to match your brand.",
    scopeTitle: "What I offer",
    deliverables: [
      ["Logo Design", "A primary logo and simple alternate versions."],
      ["Color Palette & Typography", "Colors and fonts selected to fit your brand."],
      ["Visual Direction", "A moodboard and visual style direction for your brand."],
      ["Social Media Brand Kit", "Branded templates for posts, stories and carousels."],
      ["Basic Brand Guidelines", "Simple rules for using your logo, colors and fonts."],
      ["Website Visual Styling", "Website colors and UI elements aligned with your brand."],
    ],
    brief: "Tell me about your brand and audience, where the identity will appear, and any existing logo, colors or references you want to keep.",
    work: [],
  },
];

export const SERVICES = offerings.map((service, index) => ({
  ...service,
  number: formatNumber(index + 1),
}));
