export const PROJECT_WEBSITES = {
  "sa-enterprises": "https://s-a-enterprises-website.vercel.app/",
  devlinkhub: "https://www.devlinkhub.in/",
  "the-arrival-x": "https://thearrivalx.in/",
} as const;

// The order here also determines previous and next links on the project pages.
export const FEATURED_PROJECTS = [
  {
    id: "devlinkhub",
    name: "DevLinkHub",
    category: "Developer community & platform",
    description: "A community and platform where students find teammates, discover projects, and build together.",
    stack: ["Community", "Projects", "Events"],
    outcome: "Founder & Community Head",
    artSvg: `<svg viewBox="0 0 600 375" fill="none" style="width:100%;height:100%;"><rect width="600" height="375" fill="#0e0e13"/><circle cx="130" cy="180" r="5" fill="#5b6cff"/><circle cx="260" cy="105" r="6" fill="#efece6"/><circle cx="390" cy="220" r="5" fill="#5b6cff"/><circle cx="475" cy="135" r="4" fill="#efece6"/><path d="M130 180 260 105 390 220 475 135M260 105 320 280" stroke="#5b6cff" stroke-width="2" stroke-opacity=".5"/><text x="300" y="194" fill="#efece6" font-family="Bricolage Grotesque,sans-serif" font-weight="800" font-size="30" text-anchor="middle" letter-spacing="2">DEVLINKHUB</text><text x="300" y="222" fill="#5b6cff" font-family="JetBrains Mono,monospace" font-size="11" text-anchor="middle" letter-spacing="4">BUILD TOGETHER</text></svg>`,
  },
  {
    id: "medisync",
    name: "MediSync",
    category: "AI in healthcare",
    description: "MediSync connects doctors, patients and caregivers. It reads prescriptions with OCR, enhances them with AI and automates medication reminders. Its AI Nurse answers questions and guides users through the app.",
    stack: ["React", "FastAPI", "PostgreSQL"],
    outcome: "Medication adherence & care coordination",
    artSvg: `<svg viewBox="0 0 600 375" fill="none" style="width:100%;height:100%;"><rect width="600" height="375" fill="#0d0e14"/><path d="M105 190h94l25-45 34 95 35-74 24 24h178" stroke="#5b6cff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="198" cy="190" r="6" fill="#efece6"/><circle cx="293" cy="240" r="6" fill="#5b6cff"/><text x="300" y="100" fill="#efece6" font-family="Bricolage Grotesque,sans-serif" font-weight="800" font-size="32" text-anchor="middle" letter-spacing="2">MEDISYNC</text><text x="300" y="128" fill="#5b6cff" font-family="JetBrains Mono,monospace" font-size="11" text-anchor="middle" letter-spacing="3">CONNECTED CARE</text></svg>`,
  },
  {
    id: "fasalsathii",
    name: "FasalSathii",
    category: "AgriTech",
    description: "Farmers can check soil quality at any time. FasalSathii waters the field automatically based on soil and crop needs, sends fertiliser reminders and suggests ways to protect crops from excess water.",
    stack: ["React", "Python", "FastAPI", "PyTorch"],
    outcome: "Smart irrigation, crop care & mandi prices",
    artSvg: `<svg viewBox="0 0 600 375" fill="none" style="width:100%;height:100%;"><rect width="600" height="375" fill="#0d1012"/><rect x="190" y="92" width="220" height="184" rx="12" stroke="#efece6" stroke-width="1" stroke-dasharray="7 6" stroke-opacity=".55"/><path d="M301 112c-58 35-68 83-24 123 33-31 53-71 24-123Z" stroke="#5b6cff" stroke-width="2"/><path d="M293 232c4-46 6-72 8-107m-8 77-19-23m22-10 17-23" stroke="#5b6cff" stroke-width="1.5"/><text x="300" y="70" fill="#efece6" font-family="Bricolage Grotesque,sans-serif" font-weight="800" font-size="28" text-anchor="middle" letter-spacing="2">FASALSATHII</text><text x="300" y="320" fill="#5b6cff" font-family="JetBrains Mono,monospace" font-size="11" text-anchor="middle" letter-spacing="3">AUTOMATED FARMING ASSISTANT</text></svg>`,
  },
  {
    id: "sa-enterprises",
    name: "S.A. Enterprises",
    category: "Business website project",
    description: "A website project for S.A. Enterprises, focused on presenting the company and its services online.",
    stack: ["React", "JavaScript", "Business website"],
    outcome: "Business website project",
    artSvg: `<svg viewBox="0 0 600 375" fill="none" style="width:100%;height:100%;"><rect width="600" height="375" fill="#111116"/><circle cx="300" cy="185" r="110" stroke="#5b6cff" stroke-width="1.5" stroke-dasharray="3 8" opacity=".65"/><path d="M124 188h101m150 0h101M300 69v53m0 127v57" stroke="#5b6cff" stroke-opacity=".45"/><circle cx="300" cy="185" r="8" fill="#5b6cff"/><text x="300" y="177" fill="#efece6" font-family="Bricolage Grotesque,sans-serif" font-weight="800" font-size="30" text-anchor="middle" letter-spacing="1">S.A. ENTERPRISES</text><text x="300" y="207" fill="#5b6cff" font-family="JetBrains Mono,monospace" font-size="11" text-anchor="middle" letter-spacing="3">BUSINESS WEBSITE PROJECT</text></svg>`,
  },
] as const;

export const MORE_PROJECTS = [
  {
    id: "drone-video-to-3d",
    name: "Drone Video to 3D",
    category: "Computer vision experiment",
    description: "An experiment exploring frame matching as a way to create 3D point clouds from aerial footage.",
    stack: "Python · OpenCV · NumPy · Three.js",
  },
  {
    id: "vaitra",
    name: "Vaitra",
    category: "Healthcare · Care Coders",
    description: "A team prototype for appointments, wait-time estimates, and patient records, presented at a BIST state-level hackathon on Apr 29–30, 2025.",
    stack: "Team prototype · Healthcare",
  },
  {
    id: "music-player",
    name: "Aura Music",
    category: "Mobile · React Native",
    description: "A music player prototype made with React Native and Expo.",
    stack: "React Native · Expo",
  },
  {
    id: "devlinkhub-event-portal",
    name: "DevLinkHub Event Portal",
    category: "In design",
    description: "An event portal in design, with separate workspaces for admins, organisers, evaluators, mentors, and staff. Starting with the internal admin dashboard.",
    stack: "Product design · Event tools",
  },
  {
    id: "personal-portfolio",
    name: "Personal Portfolio",
    category: "Web · Interaction",
    description: "A personal portfolio with layered portrait typography and motion.",
    stack: "React · Motion · Web design",
  },
] as const;

export type Project = (typeof FEATURED_PROJECTS)[number] | (typeof MORE_PROJECTS)[number];

export const projectUrl = (id: Project["id"]) => `/projects/${id}`;
export const formatNumber = (number: number) => String(number).padStart(2, "0");
