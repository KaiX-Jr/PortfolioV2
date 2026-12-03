export const siteUrl = "https://swapnoneelmondal.vercel.app/";
export const name = "Swapnoneel Mondal";
export const email = "swapnoneelmondal@gmail.com";
export const resumePath = "/Swapnoneel_Mondal_Resume.pdf";

export const socialLinks = [
  { label: "GitHub", href: "https://github.com/KaiX-Jr" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/swapnoneel07" },
  { label: "Instagram", href: "https://instagram.com/neelbaba_" },
];

export const navigation = [
  { href: "#projects", label: "Work" },
  { href: "#stack", label: "Stack" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#resume", label: "Résumé" },
  { href: "#contact", label: "Contact" },
];

export interface Project {
  id: string;
  name: string;
  category: string;
  description: string;
  detail: string;
  stack: string[];
  image: string;
  imageAlt: string;
  website?: string;
  source?: string;
}

export const projects: Project[] = [
  {
    id: "verselyr",
    name: "Verselyr",
    category: "Open-source Linux application",
    description: "Your music, with a little more life.",
    detail: "A native Linux app that adds word-synced lyrics and audio-reactive visuals to MPRIS-compatible music players. GTK 4 runs the interface, OpenGL renders the effects, and a drift-corrected clock keeps lyrics moving when a player reports stale timestamps.",
    stack: ["Rust", "GTK 4", "OpenGL", "MPRIS"],
    image: "/images/verselyr.webp",
    imageAlt: "Verselyr highlighting the current word in a line of synchronized song lyrics",
    website: "https://kaix-jr.github.io/verselyr/",
    source: "https://github.com/KaiX-Jr/verselyr",
  },
  {
    id: "scholar-os",
    name: "Scholar OS",
    category: "Academic software and AI",
    description: "Less administrative chaos. More time to actually learn.",
    detail: "An academic workspace that turns classroom photos into structured notes, generates AI-assisted quizzes, and gives students a clearer view of attendance and academic progress.",
    stack: ["Next.js", "React", "TypeScript", "Google Gemini", "Tailwind CSS"],
    image: "/images/scholar-os.png",
    imageAlt: "Scholar OS homepage introducing its study tools and academic workspace",
    website: "https://scholardashboard.vercel.app/",
    source: "https://github.com/KaiX-Jr/scholar-os",
  },
  {
    id: "dynovision",
    name: "Dynovision",
    category: "Computer vision and gesture interfaces",
    description: "An interface that sees more than clicks.",
    detail: "A browser-based computer vision project exploring real-time body and hand tracking, gesture recognition and visual telemetry. The vision models run on the device and draw detections over the camera feed.",
    stack: ["React", "MobileNetV2", "MediaPipe", "HTML5 Canvas"],
    image: "/images/dynovision.png",
    imageAlt: "Dynovision’s computer vision interface with tracking controls and detection panels",
    website: "https://dynovision.netlify.app/",
    source: "https://github.com/KaiX-Jr/dynovision",
  },
  {
    id: "logisimulate",
    name: "LogiSimulate",
    category: "Digital systems and logic simulation",
    description: "Making digital logic a little less abstract.",
    detail: "A digital logic simulation project exploring truth tables, Boolean networks, circuit behaviour and gate propagation.",
    stack: ["Python", "C", "Logisim", "Digital circuits"],
    image: "/images/logisimulate.jpg",
    imageAlt: "A logic circuit built from interconnected gates and labelled signal paths",
  },
  {
    id: "datapredict-ml",
    name: "DataPredict ML",
    category: "Machine learning and data analytics",
    description: "Finding patterns beneath the numbers.",
    detail: "A computational project exploring data analysis, matrix operations, numerical modelling and predictive statistics.",
    stack: ["Python", "MATLAB", "NumPy", "Data analytics"],
    image: "/images/datapredict-ml.jpg",
    imageAlt: "DataPredict ML artwork showing computational plots and predictive analytics",
  },
];

export const timeline = [
  { date: "November 2026", title: "Verselyr", note: "Independent open-source Linux development.", tools: "Rust, GTK 4, OpenGL, MPRIS" },
  { date: "2025–2026", title: "Interactive web development", note: "Independent development of Scholar OS and Dynovision.", tools: "React, Next.js, TypeScript, Gemini, MediaPipe" },
  { date: "2024–2025", title: "Digital logic and data modelling", note: "Explored circuits and predictive modelling through LogiSimulate and DataPredict ML.", tools: "Python, C, Logisim, MATLAB, NumPy" },
  { date: "2024–Present", title: "Computer Science & Engineering", note: "B.Tech at the Institute of Engineering & Management, Kolkata.", tools: "Data structures, algorithms, discrete mathematics, computer architecture, practical software development" },
];

export const skills = [
  { name: "Languages & foundations", description: "From the algorithms underneath to the semantics of the page.", tools: ["Python", "C", "MATLAB", "JavaScript", "TypeScript", "HTML", "CSS"] },
  { name: "Frontend engineering", description: "Interfaces, application structure and motion.", tools: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "Anime.js", "Responsive UI"] },
  { name: "AI & computer vision", description: "Working with images, gestures, sound and model output.", tools: ["Google Gemini", "Computer vision", "MediaPipe", "MobileNetV2", "Web Audio API", "Canvas"] },
  { name: "Systems & development tools", description: "Building, simulating, tracking and shipping software.", tools: ["Rust", "GTK 4", "OpenGL", "Git", "GitHub", "Node.js", "Express", "MongoDB", "MySQL", "Logisim", "Vercel", "Netlify"] },
];

export const approach = [
  { title: "Understand it.", description: "Break the problem into smaller pieces. Work out what the user needs, what the system must do and what can be left out.", stages: ["User needs", "Requirements", "Scope"], annotation: "Turn observations into a problem you can describe." },
  { title: "Build it.", description: "Choose the right tools, establish the architecture and make something usable. Experiment where it helps, simplify where it doesn't.", stages: ["Inputs", "System", "Prototype"], annotation: "Follow the data from the input through to something you can use." },
  { title: "Refine it.", description: "Test the interaction, fix the rough edges and improve performance. Something looking finished is not the same as it being finished.", stages: ["Test", "Measure", "Adjust"], annotation: "Feed what you learn from testing back into the next version." },
];

export const houseRules = [
  "Make it work before making it beautiful.",
  "Make it beautiful without breaking what works.",
  "Understand the problem before choosing the framework.",
  "Performance is part of the experience.",
  "Never confuse more features with better software.",
  "Keep learning.",
];
