import { ArrowRight, Plus } from "lucide-react";
import { approach, houseRules, skills, timeline } from "@/lib/portfolio";

export function Capabilities() {
  return (
    <section className="section stack-section" id="stack" tabIndex={-1} aria-labelledby="stack-title">
      <div className="wrap">
        <div className="section-index mono"><span>INDEX / 02</span><span>Engineering capabilities</span></div>
        <div className="grid stack-layout">
          <div className="editorial-copy">
            <h2 id="stack-title">The tools<br /><em>behind the work.</em></h2>
            <p>The stack changes. The need to understand what I&apos;m building doesn&apos;t.</p>
          </div>
          <div className="stack-index">
            {skills.map(({ name, description, tools }, index) => (
              <details key={name} open={index === 0}>
                <summary><span className="mono">0{index + 1}</span><strong>{name}</strong><Plus className="disclosure-icon" size={20} aria-hidden="true" /></summary>
                <div className="stack-detail">
                  <p>{description}</p>
                  <ul className="tech-list">{tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Approach() {
  return (
    <section className="section wrap" id="approach" aria-labelledby="approach-title">
      <div className="section-index mono"><span>INDEX / 03</span><span>Engineering approach</span></div>
      <div className="section-heading grid">
        <h2 id="approach-title">Three steps.<br />Plenty of iterations.<br /><em>One working idea.</em></h2>
        <p>Good software starts with understanding the problem. Everything else is an implementation detail. Usually a surprisingly complicated one.</p>
      </div>
      <ol className="process-list">
        {approach.map(({ title, description, stages, annotation }, index) => (
          <li key={title} className="process-step" data-reveal>
            <span className="process-number mono">0{index + 1}</span>
            <h3>{title}</h3>
            <p>{description}</p>
            <details className="process-diagram">
              <summary>
                <svg className="step-drawing" viewBox="0 0 200 64" fill="none" aria-hidden="true">
                  {index === 0 && <>
                    <path d="M37 13h15l36 19h47M37 32h51M37 51h15l36-19" />
                    <circle cx="30" cy="13" r="6" /><circle cx="30" cy="32" r="6" /><circle cx="30" cy="51" r="6" />
                    <rect x="136" y="18" width="34" height="28" />
                  </>}
                  {index === 1 && <>
                    <path d="M47 32h33m40 0h33M69 26l6 6-6 6m72-12 6 6-6 6" />
                    <rect x="18" y="21" width="28" height="22" /><rect x="81" y="14" width="38" height="36" /><rect x="154" y="21" width="28" height="22" />
                  </>}
                  {index === 2 && <>
                    <path d="M64 18h75a14 14 0 0 1 0 28H61a14 14 0 0 1 0-28m64-6 6 6-6 6M77 40l-6 6 6 6" />
                    <circle cx="61" cy="18" r="4" /><circle cx="139" cy="46" r="4" />
                  </>}
                </svg>
                <span>Trace this step</span><Plus size={17} className="disclosure-icon" aria-hidden="true" />
              </summary>
              <div className="flow">
                {stages.map((stage, position) => (
                  <span key={stage} className="flow-item"><b>{stage}</b>{position < stages.length - 1 && <ArrowRight size={13} aria-hidden="true" />}</span>
                ))}
              </div>
              <p>{annotation}</p>
            </details>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function About() {
  return (
    <section className="section about-section" id="about" tabIndex={-1} aria-labelledby="about-title">
      <div className="wrap">
        <div className="section-index mono"><span>INDEX / 04</span><span>About &amp; experience</span></div>
        <div className="grid about-layout">
          <div className="editorial-copy">
            <h2 id="about-title">A little<br />about the person<br /><em>behind the pixels.</em></h2>
            <p>I&apos;m Swapnoneel Mondal, a computer science student at the Institute of Engineering &amp; Management in Kolkata.</p>
            <p>I enjoy exploring the space between engineering and design, from interactive browser experiences to native Linux applications.</p>
            <p>Most of my work begins with a simple question: what happens if I try building this myself?</p>
            <p className="about-signature">Still learning. Still building.</p>
          </div>
          <aside className="house-rules" aria-labelledby="rules-title" data-reveal>
            <div className="mono rules-top"><span>KAIX-JR</span><span>PERSONAL NOTES</span></div>
            <h3 id="rules-title">House rules</h3>
            <ol>{houseRules.map((rule) => <li key={rule}>{rule}</li>)}</ol>
          </aside>
        </div>
        <section className="experience grid" id="experience" tabIndex={-1} aria-labelledby="experience-title">
          <h3 id="experience-title">Experience</h3>
          <ol className="timeline">
            {timeline.map(({ date, title, note, tools }) => (
              <li key={title}>
                <span className="mono">{date}</span>
                <div><h4>{title}</h4><p>{note}</p><p className="timeline-tools">{tools}</p></div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </section>
  );
}

const questions = [
  { question: "What kind of projects do you work on?", answer: "I build interactive web applications, AI-assisted tools, native software and projects that help me explore new areas of computer science." },
  { question: "Are you open to opportunities?", answer: <>If you have something in mind, <a href="#contact">get in touch</a> and tell me a little about it.</> },
  { question: "What technologies do you use?", answer: "It depends on the problem. My work includes React, Next.js, TypeScript, Python, Rust and tools for computer vision and digital systems." },
  { question: "Can I explore your source code?", answer: <>Public projects and experiments are available on <a href="https://github.com/KaiX-Jr">my GitHub profile</a>. Individual repository links are included where available.</> },
  { question: "How can I contact you?", answer: <>Use the <a href="#contact">contact form</a> or the email and social links below.</> },
];

export function Questions() {
  return (
    <section className="section wrap faq grid" aria-labelledby="faq-title">
      <h2 id="faq-title">A few<br /><em>good questions.</em></h2>
      <div className="question-list">
        {questions.map(({ question, answer }) => (
          <details key={question} name="questions">
            <summary><span>{question}</span><Plus className="disclosure-icon" size={20} aria-hidden="true" /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
