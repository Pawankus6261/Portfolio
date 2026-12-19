import { PROJECT_WEBSITES, projectUrl, type Project } from "./projects";

export interface ProjectLink {
  label: string;
  href: string;
}

export interface StorySection {
  id: string;
  title: string;
  paragraphs: string[];
  flow?: string[];
  milestones?: { date: string; heading: string; description: string; link?: ProjectLink }[];
  link?: ProjectLink;
}

interface ProjectStory {
  eyebrow: string;
  intro: string;
  facts: [string, string][];
  action?: ProjectLink;
  sections: StorySection[];
  outcome: { title: string; text: string };
}

export const PROJECT_STORIES: Record<Project["id"], ProjectStory> = {
  devlinkhub: {
    eyebrow: "Community platform · 2025—Now",
    intro: "I started DevLinkHub to help students with a project idea find the people to build it with.",
    facts: [
      ["Role", "Founder & Community Head"],
      ["Timeline", "2025 — Present"],
      ["Focus", "Community, platform & events"],
    ],
    action: { label: "Visit DevLinkHub", href: PROJECT_WEBSITES.devlinkhub },
    sections: [
      {
        id: "challenge",
        title: "The challenge",
        paragraphs: [
          "A student has an idea and needs a teammate. Another student wants the experience of building something, but hasn’t found a project to join. How do they find each other?",
          "That question shaped DevLinkHub. The community gives students a place to share what they’re working on, meet other developers and try working together on a challenge.",
        ],
        flow: ["Share an idea", "Find teammates", "Build together"],
      },
      {
        id: "work",
        title: "What I built with the team",
        paragraphs: [
          "I work on the website and the tools we use to run events. The platform brings projects and community challenges together so students can explore an idea or join others around a shared problem.",
          "As Community Head, I also lead outreach, work with partners and plan events with our team. Those events give people who meet through DevLinkHub a specific problem to tackle together.",
        ],
        link: { label: "Meet the team", href: "https://www.devlinkhub.in/about" },
      },
      {
        id: "history",
        title: "How it grew",
        paragraphs: ["DevLinkHub grew from helping people find collaborators to organising challenges where teams could work on the same brief."],
        milestones: [
          {
            date: "2025",
            heading: "Starting DevLinkHub",
            description: "I founded the community around student projects. The starting point was simple. Someone with an idea could share it, and someone looking for a team could see where they might contribute.",
          },
          {
            date: "1 December 2026",
            heading: "PromptWars × DevLinkHub",
            description: "Our team organised a hybrid challenge with Hack2skill as part of Google for Developers’ Build with AI. Over eight hours, teams online and at BIST in Bhopal explored how AI could help explain why civic complaints keep recurring.",
            link: { label: "View event details", href: "https://www.devlinkhub.in/events/promptwar-x-delinkhub" },
          },
          {
            date: "Now",
            heading: "Chapter Two",
            description: "Our focus is on local teams learning together through short, practical hack sprints. I’m also designing an event portal around the different jobs people do on event day, from registration to evaluation.",
            link: { label: "Explore the event portal design", href: projectUrl("devlinkhub-event-portal") },
          },
        ],
      },
    ],
    outcome: {
      title: "Impact",
      text: "Students can now meet through a shared project and work together at a live event. At PromptWars, that meant taking on a local civic problem alongside other teams.",
    },
  },

  medisync: {
    eyebrow: "AI healthcare platform",
    intro: "I built MediSync to connect doctors, patients and caregivers in one app. It automates prescription processing, supports medication adherence and includes an AI Nurse.",
    facts: [
      ["Built for", "Doctors, patients & caregivers"],
      ["Focus", "Medication adherence & care coordination"],
      ["Stack", "React, FastAPI, PostgreSQL"],
    ],
    sections: [
      {
        id: "challenge",
        title: "Care beyond the consultation",
        paragraphs: [
          "A doctor writes a prescription during a visit. At home, the patient needs to know what’s due today. A caregiver helping with that routine needs to know when to check in.",
          "I built MediSync around those three needs. The doctor’s prescription feeds into the patient’s daily schedule, and follow-up alerts bring the caregiver into the same routine.",
        ],
        flow: ["Doctor’s prescription", "Patient’s daily schedule", "Caregiver follow-up"],
      },
      {
        id: "prescriptions",
        title: "Prescription OCR and AI enhancement",
        paragraphs: [
          "When a prescription comes in as an image, MediSync uses optical character recognition (OCR) to extract the text automatically. This saves users from typing out the prescription line by line.",
          "I paired OCR with AI prescription enhancement and connected the digital prescription to the patient dashboard. Patients can see the doctor’s instructions alongside their reminders.",
        ],
      },
      {
        id: "patient",
        title: "Medication adherence",
        paragraphs: [
          "For patients, the daily challenge is keeping up with the schedule their doctor prescribed. I built automated reminders into MediSync so patients don’t have to keep the whole schedule in mind.",
          "For example, when an evening reminder arrives, the patient can open the dashboard to check which medicine it refers to and review the doctor’s instructions.",
        ],
      },
      {
        id: "caregiver",
        title: "Caregiver follow-up",
        paragraphs: [
          "A patient and a caregiver need different notifications. The patient gets a medication reminder. The caregiver receives a follow-up alert that prompts them to check in with the patient.",
        ],
      },
      {
        id: "ai-nurse",
        title: "The AI Nurse",
        paragraphs: [
          "I built the AI Nurse to answer questions and help people move through MediSync. A patient can ask where to find their prescription, for example, and the assistant can open the relevant screen automatically.",
          "The assistant also helps users find the app’s emergency options. Someone looking for urgent help can ask for it directly without having to know where those controls are in the menu.",
        ],
        flow: ["Ask a question", "Get an answer", "Open the relevant screen"],
      },
    ],
    outcome: {
      title: "What I built",
      text: "MediSync connects the doctor’s prescription to everyday care. Patients can follow their schedule and ask the AI Nurse for help, while caregivers get a prompt when it’s time to check in.",
    },
  },

  fasalsathii: {
    eyebrow: "AgriTech · Automated farming assistant",
    intro: "I built FasalSathii so farmers can check soil quality at any time. It waters the field automatically based on what the soil and plants need, and alerts farmers when it’s time to apply fertiliser.",
    facts: [
      ["Built for", "Farmers"],
      ["Focus", "Automatic irrigation & crop care"],
      ["Stack", "React, Python, FastAPI, PyTorch"],
    ],
    sections: [
      {
        id: "challenge",
        title: "From the field to the mandi",
        paragraphs: [
          "The same field can need water during a dry spell and have too much of it after heavy rain. I wanted FasalSathii to handle routine watering and help farmers decide what to do when conditions change.",
          "Farmers can also investigate signs of disease with a phone photo, find treatment options and check prices at the mandi, the local agricultural market. The app explains its findings in the farmer’s own language.",
        ],
      },
      {
        id: "soil",
        title: "Soil checks and automatic irrigation",
        paragraphs: [
          "Field sensors give farmers a way to check soil quality whenever they need to. FasalSathii uses those readings together with the crop’s water requirements to decide when the field needs water.",
          "When the soil and plants need water, the system starts irrigation automatically. The farmer can check the latest soil conditions without having to start each watering cycle by hand.",
        ],
        flow: ["Soil readings", "Crop water needs", "Automatic irrigation"],
      },
      {
        id: "field-care",
        title: "Fertiliser reminders and excess water",
        paragraphs: [
          "When it’s time to apply fertiliser, FasalSathii sends the farmer a notification. That gives them a reminder even when they haven’t opened the app to check the field.",
          "FasalSathii also analyses local weather and rainfall. If excess water collects in the field, it suggests ways to protect the crop and reduce the risk of damage from waterlogging.",
        ],
      },
      {
        id: "approach",
        title: "Crop quality and disease detection",
        paragraphs: [
          "The assistant analyses crop quality automatically. When a farmer spots a problem, they can photograph the affected part of the plant. FasalSathii checks the image for visible signs of disease and identifies possible causes.",
          "I used Python and PyTorch for image analysis, FastAPI to connect it to the app and React to display the results.",
        ],
        flow: ["Crop photo", "Disease analysis", "Treatment suggestions"],
      },
      {
        id: "limits",
        title: "When a photo is unclear",
        paragraphs: [
          "If the leaf is out of focus or the spots are hidden in shadow, the image may show too little detail to distinguish between possible causes. A clearer photo of the affected area would give the analysis more to work with.",
        ],
      },
      {
        id: "guidance",
        title: "Treatment options and stores",
        paragraphs: [
          "For each suspected crop disease, FasalSathii suggests relevant treatment options and explains them in the farmer’s language. Farmers can also look up agricultural supply stores in the app.",
        ],
      },
      {
        id: "mandi",
        title: "Checking mandi prices",
        paragraphs: [
          "At harvest, the question shifts from how the crop is growing to what it might sell for. Farmers can look up mandi rates for their crop and use those prices as a reference when deciding whether to sell.",
        ],
      },
    ],
    outcome: {
      title: "What I built",
      text: "FasalSathii handles routine irrigation and helps farmers decide when to apply fertiliser, how to respond to excess water or crop disease, and what price to expect at the mandi.",
    },
  },

  "sa-enterprises": {
    eyebrow: "Business website project",
    intro: "I built a website for S.A. Enterprises to help visitors understand the business, explore its services and decide whether to get in touch.",
    facts: [
      ["Project", "Business website"],
      ["Focus", "Company & services"],
      ["Stack", "React, JavaScript"],
    ],
    action: { label: "Visit website", href: PROJECT_WEBSITES["sa-enterprises"] },
    sections: [
      {
        id: "challenge",
        title: "What a visitor needs to know",
        paragraphs: [
          "Someone hearing about S.A. Enterprises for the first time needs an introduction. Someone who already knows the company may have a specific service in mind. Both visitors need to work out whether the business can help.",
          "I used those two starting points to think through the order of information on the site.",
        ],
        flow: ["Meet the company", "Explore services", "Decide to enquire"],
      },
      {
        id: "structure",
        title: "Organising the information",
        paragraphs: [
          "The company introduction gives the services context. The service descriptions do the more specific job of helping visitors compare what they need with what the company offers.",
          "That gives the page a natural reading order. Start with who the business is, move to what it does and let visitors decide whether to take the conversation further.",
        ],
      },
      {
        id: "development",
        title: "Building the website",
        paragraphs: [
          "I used React and JavaScript to build the website. The source code is available on GitHub.",
        ],
        link: { label: "View source code", href: "https://github.com/Pawankus6261/S.A.-Enterprises-website" },
      },
    ],
    outcome: {
      title: "The result",
      text: "S.A. Enterprises has a single place to introduce the company and explain its services to prospective customers.",
    },
  },

  "drone-video-to-3d": {
    eyebrow: "Computer vision · Experiment",
    intro: "This experiment explores how a moving drone camera can turn different views of the same scene into a cloud of points in 3D.",
    facts: [
      ["Input", "Aerial video"],
      ["Output", "3D point cloud"],
      ["Tools", "Python, OpenCV, NumPy, Three.js"],
    ],
    sections: [
      {
        id: "frames",
        title: "Finding the same point twice",
        paragraphs: [
          "As a drone moves, the same feature appears in different positions across the video. Think of a corner of a roof that stays visible for several frames. The first challenge is recognising that corner from each new angle.",
          "I’m exploring feature matching with OpenCV and Python. The matches connect positions in one frame with positions in another.",
        ],
        flow: ["Video frames", "Matched features", "3D points"],
      },
      {
        id: "depth",
        title: "Where depth comes from",
        paragraphs: [
          "If you know how the camera moved, you can trace a line from each camera position through the matched feature. Where those lines come closest gives an estimate of the feature’s position in space.",
          "Repeating that process for many features produces a point cloud. NumPy supports the numerical work and Three.js is the tool for viewing the points in 3D.",
        ],
      },
    ],
    outcome: {
      title: "Open question",
      text: "How much of the scene can be recovered when frames have little overlap or repeated patterns make several points look alike?",
    },
  },

  vaitra: {
    eyebrow: "Healthcare · Team prototype",
    intro: "Our team, Care Coders, built Vaitra around three parts of a hospital visit. We explored appointment booking, wait estimates and patient records.",
    facts: [
      ["Team", "Care Coders"],
      ["Event", "State-level hackathon at BIST"],
      ["Dates", "29–30 April 2025"],
    ],
    sections: [
      {
        id: "registration",
        title: "Starting with registration",
        paragraphs: [
          "The prototype starts with the hospital and department. Those choices put the visit in context before the patient fills in their details and requests a token.",
          "The registration screen also asks for a support person. That brings someone accompanying the patient into the booking process.",
        ],
      },
      {
        id: "visit",
        title: "Beyond the appointment",
        paragraphs: [
          "A booking answers where to go. A wait estimate answers a different question once a patient arrives. Our prototype looked at both moments, alongside the patient records that give the visit context.",
        ],
        flow: ["Registration", "Appointment", "Estimated wait"],
      },
    ],
    outcome: {
      title: "Hackathon presentation",
      text: "We presented Vaitra as Team Care Coders at the state-level hackathon at BIST in Bhopal on 29–30 April 2025.",
    },
  },

  "music-player": {
    eyebrow: "Mobile audio · Prototype",
    intro: "I built Aura Music to explore what happens to background audio when another app interrupts a track.",
    facts: [
      ["Stage", "Mobile prototype"],
      ["Focus", "Background playback"],
      ["Tools", "React Native, Expo"],
    ],
    sections: [
      {
        id: "player",
        title: "When the player is out of sight",
        paragraphs: [
          "The player is only on screen for part of a listening session. Once a track is playing, someone might open another app or put their phone away. Music can still be the main thing they’re paying attention to.",
          "I built the prototype with React Native and Expo. The part I’m working through is how playback behaves while the app is in the background.",
        ],
      },
      {
        id: "interruptions",
        title: "A notification arrives",
        paragraphs: [
          "The case I’m interested in starts with music playing in the background. Another app receives a notification. Does the track pause, briefly become quieter or keep playing at the same volume?",
          "What happens after the sound ends matters just as much. When the listener opens the player again, the controls should reflect what they actually hear.",
        ],
        flow: ["Music playing", "Notification", "Playback state"],
      },
    ],
    outcome: {
      title: "In progress",
      text: "I’m still investigating how the player handles notifications and what it takes to return to the expected playback state.",
    },
  },

  "devlinkhub-event-portal": {
    eyebrow: "Product design · In progress",
    intro: "I’m designing a DevLinkHub event portal around the different things organisers, staff, mentors and evaluators need to see on event day.",
    facts: [
      ["Stage", "In design"],
      ["Starting point", "Admin dashboard"],
      ["Focus", "Role-specific workspaces"],
    ],
    sections: [
      {
        id: "context",
        title: "One event, different jobs",
        paragraphs: [
          "Helping run a community event shaped how I think about the portal. At the registration desk, a staff member is helping the next person in line. A mentor is answering a team’s question. An evaluator is working through submissions.",
          "All three people are working on the same event, but opening the same dashboard would put different amounts of searching between each person and their next task.",
        ],
        link: { label: "Read the DevLinkHub case study", href: projectUrl("devlinkhub") },
      },
      {
        id: "workspaces",
        title: "Mapping the workspaces",
        paragraphs: [
          "I’m starting with the administrator’s view and mapping what belongs in each of the other workspaces. Organisers need an overview of the event. Staff need to focus on operations such as registration.",
          "The mentor and evaluator views have different priorities again. One centres on helping teams while they build, the other on reviewing the work they submit.",
        ],
      },
    ],
    outcome: {
      title: "Current scope",
      text: "The admin dashboard is the first design in progress. The organiser, staff, mentor and evaluator workspaces are planned around their separate responsibilities.",
    },
  },

  "personal-portfolio": {
    eyebrow: "Web design · Interaction",
    intro: "I built this portfolio around a layered portrait and a simple reading path from the work I’ve made to the decisions behind it.",
    facts: [
      ["Role", "Design & development"],
      ["Focus", "Typography & interaction"],
      ["Tools", "React, Framer Motion, Lenis"],
    ],
    action: { label: "View the homepage", href: "/" },
    sections: [
      {
        id: "portrait",
        title: "Putting the portrait between the words",
        paragraphs: [
          "My first name sits behind the portrait. Parts of my surname pass in front of the jacket and others tuck behind the shoulder. Splitting the letters across layers lets me control exactly where the type crosses the image.",
          "The face needs to stay clear as the layout changes, so the position of the second line matters as much as its size.",
        ],
        flow: ["Background type", "Portrait", "Foreground letters"],
      },
      {
        id: "motion",
        title: "How the layers move",
        paragraphs: [
          "I use Framer Motion to move the type and portrait by different amounts as the pointer moves. The small differences in position give the opening screen depth.",
          "Further down, the emphasis shifts to reading. Project summaries lead to individual pages, and service pages link back to examples of the work.",
        ],
      },
    ],
    outcome: {
      title: "The result",
      text: "Visitors can skim the work on the homepage or open a project directly and read about how it developed.",
    },
  },
};
