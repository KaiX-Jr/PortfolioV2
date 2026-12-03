import {
  approach,
  email,
  name,
  projects,
  resumePath,
  skills,
  siteUrl,
  socialLinks,
  timeline,
  type Project,
} from "./portfolio";
import { resumeContact, resumeSections, resumeSubtitle } from "./resume";

export const PORTFOLIO_BRAND = {
  wordmark: "SWAPNONEEL.",
  name,
  handle: "KaiX-Jr",
  email,
  resumePath,
  siteUrl,
  title: "Swapnoneel Mondal — Software Engineering & Creative Development",
  description:
    "Portfolio of Swapnoneel Mondal, a CSE (IoT) student at IEM Kolkata exploring Linux systems, applied AI, native Rust software and frontend design.",
  socialImage: "/social-preview.webp",
};

export const HERO_MEDIA = {
  image: "/images/samurai-hero.png",
  paper: "#EFE6D6",
  inkA: "#2B2F8F",
  inkB: "#FF5A36",
  restOffset: [0.0042, -0.0028] as const,
  orangeFill: 0.34,
};

export type ProjectFilter =
  | "All work"
  | "Applications"
  | "AI & computer vision"
  | "Digital systems"
  | "Data & analytics";

export const PROJECT_FILTERS: ProjectFilter[] = [
  "All work",
  "Applications",
  "AI & computer vision",
  "Digital systems",
  "Data & analytics",
];

const PROJECT_CATEGORY_MAP: Record<string, ProjectFilter> = {
  verselyr: "Applications",
  "scholar-os": "AI & computer vision",
  dynovision: "AI & computer vision",
  logisimulate: "Digital systems",
  "datapredict-ml": "Data & analytics",
};

export function matchesProjectFilter(project: Project, filter: ProjectFilter): boolean {
  if (filter === "All work") return true;
  if (filter === "Applications" && (project.id === "verselyr" || project.id === "scholar-os")) {
    return true;
  }
  return PROJECT_CATEGORY_MAP[project.id] === filter;
}

export const PROJECT_BACKSTORIES: Record<string, { why: string; challenge: string }> = {
  verselyr: {
    why: "I built Verselyr around the idea that listening to music on Linux could be a more expressive visual experience, rather than just another playback window.",
    challenge:
      "Keeping lyrics synchronised with playback despite inconsistent player timestamps using a monotonic clock anchor and drift correction — plus handling incomplete lyric timing and rendering text reliably under Wayland.",
  },
  "scholar-os": {
    why: "As an engineering student, I wanted a better way of organising academic life without scattering notes, assignments, schedules and deadlines across disconnected tools (currently in active development).",
    challenge:
      "Designing a platform architecture that stays clean, fast and genuinely useful as more productivity and AI-assisted features are introduced.",
  },
};

export const PORTFOLIO_COPY = {
  skip: "Skip to selected work",
  nav: {
    links: [
      { label: "Work", href: "#projects" },
      { label: "Approach", href: "#approach" },
      { label: "Stack", href: "#stack" },
      { label: "About", href: "#about" },
      { label: "Résumé", href: "#resume" },
      { label: "FAQ", href: "#faq" },
    ],
    cta: "Let's talk",
  },
  hero: {
    eyebrow: "PORTFOLIO / VOL. 03 · KOLKATA, INDIA",
    headlineBefore: "I build things for the",
    headlineAccent: "digital world.",
    sub: "I'm Swapnoneel Mondal, a Computer Science & Engineering (IoT) student at IEM Kolkata, working somewhere between the terminal and the canvas — Linux internals, applied AI, native software and frontend design.",
    cta1: "Explore my work",
    cta2: "Download résumé",
    metricLabel: "Selected projects",
    metricValue: String(projects.length).padStart(2, "0"),
    regLabel: "Misregistration",
    hint: "Drag the print to misregister it. Hover for the loupe, move fast for a rougher pass.",
    fig: "Fig. 01 — Samurai proof, two inks. Built to be used. Designed to be felt.",
    stickerLines: ["Built to be used", "Designed to be felt"],
    loupe: "Loupe ·",
    slug: "SWAPNONEEL · VOL. 03 · BLUE 2B2F8F · ORANGE FF5A36 · KOLKATA",
  },
  marquee: [
    "CachyOS & Hyprland",
    "Rust & GTK 4",
    "Next.js & TypeScript",
    "Computer vision",
    "Local AI & Ollama",
    "Editorial interfaces",
    "Kolkata, India",
  ],
  work: {
    eyebrow: "INDEX / 01 · SELECTED WORK",
    headingBefore: "Things I've built.",
    headingAccent: "Things I've learned.",
    sub: "A collection of independent projects, experiments and software built around problems worth solving.",
    explore: "Explore project",
  },
  approach: {
    eyebrow: "INDEX / 02 · ENGINEERING APPROACH",
    headingBefore: "Three steps. Plenty of iterations.",
    headingAccent: "One working idea.",
    sub: "Good software starts with understanding the problem. Everything else is an implementation detail. Usually a surprisingly complicated one.",
    steps: approach,
  },
  stack: {
    eyebrow: "INDEX / 03 · ENGINEERING CAPABILITIES",
    headingBefore: "The tools",
    headingAccent: "behind the work.",
    sub: "The stack changes. The need to understand what I'm building doesn't.",
    groups: skills,
  },
  about: {
    eyebrow: "INDEX / 04 · ABOUT & EXPERIENCE",
    headingBefore: "Somewhere between the terminal",
    headingAccent: "and the canvas.",
    body: [
      "I'm Swapnoneel Mondal, a Computer Science and Engineering (IoT) student at IEM Kolkata. My interest in software sits somewhere between making things work and making them worth using — moving between Linux internals, AI experiments, native applications and frontend design.",
      "I learn best when I have something real to build or fix. Documentation, stubborn error messages and broken configurations are part of the process; I prefer understanding how a system behaves in practice rather than memorising its definition.",
      "I'm drawn to software where functionality and visual identity meet. Verselyr is a good example: music, synchronised lyrics, native Rust/GTK 4 development and expressive OpenGL visuals in one place.",
      "Outside programming, I spend time gaming, listening to music, exploring anime and Japanese culture, and customising my Linux desktop. Sometimes tweaking my development environment becomes a project of its own. Occasionally, I even get back to the original project.",
    ],
    signature: "Usually with too many terminal windows open.",
    quote: "Fix the problem, not the symptom.",
    quoteBy: "House rule #1 · KaiX-Jr",
    rulesTitle: "House rules",
    rules: [
      "Fix the problem, not the symptom.",
      "Functionality is the baseline, not the finish line.",
      "Complexity needs to earn its place.",
      "Public code deserves private boundaries.",
      "Performance is part of the experience.",
      "Keep learning.",
    ],
    fieldNotesTitle: "Currently into — Field notes",
    fieldNotes: [
      "Running CachyOS and experimenting with Hyprland, Linux ricing and system-level configuration.",
      "Developing Verselyr and exploring native Rust applications, real-time synchronisation and visual rendering.",
      "Experimenting with local language models, Ollama, Whisper and AI-powered development workflows.",
      "Exploring agent-assisted development with OpenCode, Antigravity and Hermes Agent.",
      "Studying editorial web design, distinctive typography, motion and interactive portfolio experiences.",
    ],
    stats: [
      { value: 2024, label: "year B.Tech CSE (IoT) began at IEM Kolkata", static: true },
      { value: projects.length, label: "featured projects in this portfolio" },
      { value: projects.filter((p) => p.source).length, label: "verified open-source repositories" },
      { value: skills.length, label: "core engineering capability groups" },
    ],
    timeline,
  },
  resume: {
    eyebrow: "INDEX / 05 · INTERACTIVE RÉSUMÉ",
    headingBefore: "The condensed",
    headingAccent: "version of me.",
    sub: "Projects, education and technical experience. All in one document.",
    note: "Updated to include Verselyr alongside Scholar OS, Dynovision, LogiSimulate, and DataPredict ML.",
    subtitle: resumeSubtitle,
    contact: resumeContact,
    sections: resumeSections,
    transcript: [
      name.toUpperCase(),
      resumeSubtitle,
      resumeContact,
      ...resumeSections.map(({ title, text }) => `${title.toUpperCase()}\n${text}`),
    ].join("\n\n"),
  },
  contact: {
    eyebrow: "INDEX / 06 · CONTACT & COLLABORATION",
    headingBefore: "Have something worth building?",
    headingAccent: "Let's talk.",
    sub: "I'm interested in projects where systems engineering, applied AI and thoughtful interface design intersect — internships, open-source contributions, and collaborations with room for both technical experimentation and creative decisions.",
    perks: [
      "Open-source contributions & native Linux / web software",
      "Internships, collaborations & technical problem-solving",
      "Direct replies at swapnoneelmondal@gmail.com",
    ],
    inquiryTypes: [
      "General conversation",
      "Internship or job opportunity",
      "Project collaboration",
      "Open-source contribution",
      "Freelance inquiry",
    ],
  },
  faq: {
    eyebrow: "INDEX / 07 · FAQ",
    headingBefore: "A few",
    headingAccent: "good questions.",
    items: [
      {
        q: "What kind of projects do you work on?",
        a: "I build interactive web applications, AI-assisted tools, native Linux software and computational experiments that let me explore new areas of computer science.",
      },
      {
        q: "Do you specialise in one particular technology stack?",
        a: "Not exclusively. I work with Python, C and Java through coursework, Rust and GTK 4 through Verselyr, and TypeScript, React and Next.js across web projects. Linux is a recurring part of my workflow.",
      },
      {
        q: "Do you use AI when developing software?",
        a: "Yes. I use tools such as OpenCode, Antigravity and local models like Ollama and Whisper for development, experimentation and troubleshooting. AI is part of my workflow, not something I pretend doesn't exist — I still care about the architecture and decisions underneath.",
      },
      {
        q: "How do you approach a problem you haven't encountered before?",
        a: "I start by gathering context, checking the environment and narrowing down what is actually failing. Troubleshooting Linux drivers, boot configurations and desktop environments has given me plenty of practice testing targeted fixes instead of wiping everything at once.",
      },
      {
        q: "Are you open to opportunities?",
        a: "Yes — if you're working on something interesting or looking for an intern or collaborator, use the contact form above or email me directly.",
      },
    ],
  },
  closing: {
    eyebrow: "ENGINEERING BY CURIOSITY",
    headingBefore: "I build things. I break things.",
    headingAccent: "I figure out why.",
    sub: "Exploring the intersection of Linux, applied AI, software engineering and design — usually with too many terminal windows open.",
  },
  footer: {
    blurb: "CSE (IoT) student and creative developer in Kolkata. Built to be used. Designed to be felt.",
    legal: `© ${new Date().getUTCFullYear()} ${name}. Built to be used. Designed to be felt.`,
    socials: socialLinks,
  },
};
