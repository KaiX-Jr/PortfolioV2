"use client";

import { Briefcase, Calendar, MapPin, Code2, Database, ExternalLink, Monitor } from "lucide-react";
import { LiquidGlassCard } from "@/components/ui/liquid-glass";
import { GradientText } from "@/components/ui/gradient-text";
import { ShinyText } from "@/components/ui/shiny-text";
import { useSound } from "@/components/SoundProvider";

export default function Experience() {
  const { playTap } = useSound();
  const experiences = [
    {
      title: "Verselyr: Native Linux Development",
      context: "Independent open-source project",
      period: "Nov 2026",
      repository: "https://github.com/KaiX-Jr/verselyr",
      description: [
        "Built a Linux desktop app that follows media players through MPRIS and renders synchronized lyrics with audio-reactive OpenGL effects.",
        "Published alpha releases on GitHub with Linux builds for x86-64 and ARM64.",
      ],
      technologies: ["Rust", "GTK 4", "OpenGL", "MPRIS"],
    },
    {
      title: "Interactive Web Development",
      context: "Scholar OS and Dynovision · Independent projects",
      period: "2025 — 2026",
      description: [
        "Built Scholar OS to turn classroom photos into study notes and generate practice quizzes with Gemini.",
        "Built Dynovision to track body and hand gestures and display live computer vision overlays in the browser.",
      ],
      technologies: ["React", "Next.js", "TypeScript", "Gemini", "MediaPipe"],
    },
    {
      title: "Digital Logic & Data Modeling",
      context: "LogiSimulate and DataPredict ML · Projects",
      period: "2024 — 2025",
      description: [
        "Developed LogiSimulate to examine truth tables, test logic circuits, and visualize gate propagation delays.",
        "Built DataPredict ML for exploratory data analysis, matrix operations, and regression modeling.",
      ],
      technologies: ["Python", "C", "Logisim", "MATLAB", "NumPy"],
    },
    {
      title: "B.Tech in Computer Science & Engineering",
      context: "Institute of Engineering & Management (IEM)",
      period: "2024 — Present",
      location: "Kolkata, West Bengal",
      description: [
        "Studying data structures, algorithms, discrete mathematics, and computer architecture, with practical work in C and digital logic.",
      ],
      technologies: ["Data Structures", "Algorithms", "C", "Discrete Mathematics"],
    },
  ];

  return (
    <section className="py-8 sm:py-14 md:py-16 relative scroll-mt-24 sm:scroll-mt-36" id="experience">
      {/* Ambient Glow */}
      <div className="ambient-glow bg-[#10b981] w-[280px] sm:w-[450px] h-[280px] sm:h-[450px] top-1/3 left-0 opacity-15" />

      {/* Header */}
      <div className="anime-section-title flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-16 gap-3 sm:gap-4">
        <div>
          <div className="text-[10px] sm:text-xs font-mono font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-1.5 sm:mb-2 flex items-center gap-1.5 sm:gap-2">
            <Briefcase size={14} />
            <ShinyText speed={4} className="text-emerald-600 dark:text-emerald-400 font-mono">
              Background &amp; History
            </ShinyText>
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-theme-primary tracking-tight">
            Work Experience &amp;{" "}
            <GradientText
              colors={["#059669", "#10b981", "#4f46e5", "#7c3aed", "#059669"]}
              animationSpeed={6}
              className="italic font-normal"
            >
              Timeline
            </GradientText>
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-theme-secondary max-w-md leading-relaxed">
          Independent software projects, open-source releases, and computer science studies at IEM Kolkata.
        </p>
      </div>

      {/* Timeline with Liquid Glass Nodes */}
      <div className="anime-timeline-container relative max-w-4xl mx-auto">
        {/* Glowing Central Ambient Spine */}
        <div aria-hidden="true" className="absolute left-3.5 sm:left-6 md:left-8 top-[26px] sm:top-6 md:top-8 bottom-3 -translate-x-1/2 w-0.5 bg-gradient-to-b from-emerald-500/60 via-teal-500/40 to-transparent" />

        <ol role="list" className="space-y-4 sm:space-y-10">
          {experiences.map((exp) => (
            <li key={exp.title} className="anime-timeline-item relative flex items-start gap-2.5 sm:gap-6 md:gap-10">
              {/* Luminous Node Sphere */}
              <div aria-hidden="true" className="relative z-10 flex items-center justify-center w-7 h-7 sm:w-12 sm:h-12 md:w-16 md:h-16 rounded-xl sm:rounded-2xl bg-theme-card border shadow-md shrink-0 mt-3 sm:mt-0">
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 shadow-[0_0_10px_#10b981]" />
              </div>

              {/* Liquid Glass Timeline Card */}
              <LiquidGlassCard
                glowColor="#10b981"
                refractionColor="#6366f1"
                onMouseEnter={() => playTap()}
                className="min-w-0 flex-1 p-3.5 sm:p-6 md:p-8"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-1.5 sm:gap-3 mb-3 sm:mb-4 border-b border-slate-200 dark:border-white/[0.08] pb-3 sm:pb-4">
                  <div>
                    <h3 className="text-sm sm:text-xl md:text-2xl font-bold text-theme-primary">
                      {exp.title}
                    </h3>
                    <div className="text-xs sm:text-sm text-emerald-600 dark:text-emerald-300 font-semibold mt-0.5">{exp.context}</div>
                  </div>
                  <div className="flex flex-wrap items-center md:flex-col md:items-end md:shrink-0 gap-x-3 gap-y-1 text-[10px] sm:text-xs font-mono text-theme-muted pt-1">
                    <span className="flex items-center gap-1">
                      <Calendar aria-hidden="true" size={12} className="text-emerald-500 dark:text-emerald-400" />
                      {exp.period}
                    </span>
                    {exp.location && (
                      <span className="flex items-center gap-1">
                        <MapPin aria-hidden="true" size={12} className="text-teal-500 dark:text-cyan-400" />
                        {exp.location}
                      </span>
                    )}
                  </div>
                </div>

                <ul className="space-y-1.5 sm:space-y-2 mb-3 sm:mb-6">
                  {exp.description.map((item) => (
                    <li key={item} className="text-xs sm:text-sm text-theme-secondary flex items-start gap-2 leading-relaxed">
                      <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0 shadow-[0_0_6px_#10b981]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-1 sm:pt-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="bg-theme-sub text-theme-primary px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-mono border transition-all"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                {exp.repository && (
                  <a
                    href={exp.repository}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex min-h-11 w-fit items-center gap-1.5 rounded-sm text-xs sm:text-sm font-semibold text-emerald-700 underline underline-offset-4 hover:text-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 dark:text-emerald-300 dark:hover:text-emerald-200"
                  >
                    View source on GitHub
                    <ExternalLink aria-hidden="true" size={13} />
                  </a>
                )}
              </LiquidGlassCard>
            </li>
          ))}
        </ol>
      </div>

      {/* Academic & Engineering Foundation Summary Cards */}
      <div className="mt-8 sm:mt-16 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 max-w-4xl mx-auto">
        <LiquidGlassCard
          glowColor="#38bdf8"
          refractionColor="#10b981"
          className="anime-card p-4 sm:p-6 flex flex-col justify-between"
        >
          <div>
            <div className="p-2 sm:p-3 rounded-2xl bg-teal-500/15 dark:bg-cyan-500/20 text-teal-600 dark:text-cyan-300 border border-teal-500/30 shadow-sm w-fit mb-2.5 sm:mb-4">
              <Monitor size={18} />
            </div>
            <h3 className="text-sm sm:text-base font-bold text-theme-primary">
              Linux Desktop
            </h3>
            <div className="text-[11px] sm:text-xs font-mono text-teal-600 dark:text-cyan-300 mt-0.5 mb-1.5">Rust, GTK 4 &amp; OpenGL</div>
            <p className="text-xs text-theme-secondary leading-relaxed">
              Desktop media integration, audio visualization, and graphics on Wayland and X11.
            </p>
          </div>
        </LiquidGlassCard>

        <LiquidGlassCard
          glowColor="#10b981"
          refractionColor="#6366f1"
          className="anime-card p-4 sm:p-6 flex flex-col justify-between"
        >
          <div>
            <div className="p-2 sm:p-3 rounded-2xl bg-emerald-500/15 dark:bg-indigo-500/20 text-emerald-600 dark:text-indigo-300 border border-emerald-500/30 shadow-sm w-fit mb-2.5 sm:mb-4">
              <Code2 size={18} />
            </div>
            <h3 className="text-sm sm:text-base font-bold text-theme-primary">
              Interactive Web Systems
            </h3>
            <div className="text-[11px] sm:text-xs font-mono text-emerald-600 dark:text-indigo-300 mt-0.5 mb-1.5">React 19 &amp; Next.js 16</div>
            <p className="text-xs text-theme-secondary leading-relaxed">
              Responsive interfaces, browser-based computer vision, and AI-assisted study tools.
            </p>
          </div>
        </LiquidGlassCard>

        <LiquidGlassCard
          glowColor="#6366f1"
          refractionColor="#38bdf8"
          className="anime-card p-4 sm:p-6 flex flex-col justify-between"
        >
          <div>
            <div className="p-2 sm:p-3 rounded-2xl bg-indigo-500/15 dark:bg-purple-500/20 text-indigo-600 dark:text-purple-300 border border-indigo-500/30 shadow-sm w-fit mb-2.5 sm:mb-4">
              <Database size={18} />
            </div>
            <h3 className="text-sm sm:text-base font-bold text-theme-primary">
              Data &amp; Simulations
            </h3>
            <div className="text-[11px] sm:text-xs font-mono text-indigo-600 dark:text-purple-300 mt-0.5 mb-1.5">Python, MATLAB &amp; Logic</div>
            <p className="text-xs text-theme-secondary leading-relaxed">
              Circuit simulation, exploratory data analysis, and predictive modeling.
            </p>
          </div>
        </LiquidGlassCard>
      </div>
    </section>
  );
}
