"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Download, FileText, X } from "lucide-react";
import { PORTFOLIO_BRAND, PORTFOLIO_COPY } from "@/lib/presswork";
import { StudioHalftoneSlab } from "./RisoArt";

export function StudioSection({ onPlayClick }: { onPlayClick: () => void }) {
  const statsRef = useRef<HTMLUListElement | null>(null);
  const resumeDialogRef = useRef<HTMLDialogElement | null>(null);
  const resumeBtnRef = useRef<HTMLButtonElement | null>(null);
  const outsideClickRef = useRef(false);

  const [counts, setCounts] = useState<number[]>(() => PORTFOLIO_COPY.about.stats.map((s) => s.value));
  const [resumeOpen, setResumeOpen] = useState(false);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        io.disconnect();
        const dur = 1100;
        const t0 = performance.now();
        const step = (now: number) => {
          const p = Math.min(1, (now - t0) / dur);
          const eased = 1 - Math.pow(1 - p, 2);
          setCounts(PORTFOLIO_COPY.about.stats.map((s) => (s.static ? s.value : Math.round(s.value * eased))));
          if (p < 1) rafId = requestAnimationFrame(step);
        };
        rafId = requestAnimationFrame(step);
      },
      { threshold: 0.35 },
    );

    io.observe(el);
    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    const dlg = resumeDialogRef.current;
    if (!dlg) return;
    if (resumeOpen) {
      if (!dlg.open) dlg.showModal();
    } else if (dlg.open) {
      dlg.close();
    }
  }, [resumeOpen]);

  const handleCopyResume = async () => {
    onPlayClick();
    try {
      await navigator.clipboard.writeText(PORTFOLIO_COPY.resume.transcript);
      setCopyStatus("copied");
      window.setTimeout(() => setCopyStatus("idle"), 2600);
    } catch {
      setCopyStatus("error");
    }
  };

  return (
    <>
      <section className="sec studio" id="about" aria-labelledby="about-title">
        <div className="container">
          <div className="studio-grid">
            <div className="studio-copy">
              <span className="chip" data-reveal="">
                {PORTFOLIO_COPY.about.eyebrow}
              </span>
              <h2 id="about-title" className="mis" data-reveal="">
                {PORTFOLIO_COPY.about.headingBefore} <em>{PORTFOLIO_COPY.about.headingAccent}</em>
              </h2>
              <div className="studio-body" data-reveal="">
                {PORTFOLIO_COPY.about.body.map((para) => (
                  <p key={para}>{para}</p>
                ))}
                <p className="about-sig">{PORTFOLIO_COPY.about.signature}</p>
              </div>

              <ul ref={statsRef} className="stats" id="stats">
                {PORTFOLIO_COPY.about.stats.map((stat, idx) => (
                  <li
                    key={stat.label}
                    data-reveal=""
                    style={{ ["--reveal-delay" as string]: `${idx * 60}ms` }}
                  >
                    <b>{stat.static ? stat.value : String(counts[idx]).padStart(2, "0")}</b>
                    <span>{stat.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="studio-art">
              <div className="halftone-slab" aria-hidden="true">
                <StudioHalftoneSlab />
              </div>
              <blockquote className="pull" data-reveal="">
                <p>{PORTFOLIO_COPY.about.quote}</p>
                <footer>{PORTFOLIO_COPY.about.quoteBy}</footer>
              </blockquote>
              <div className="rules" data-reveal="">
                <i className="tape t1" aria-hidden="true" />
                <h3>{PORTFOLIO_COPY.about.rulesTitle}</h3>
                <ol id="rules">
                  {PORTFOLIO_COPY.about.rules.map((rule) => (
                    <li key={rule}>{rule}</li>
                  ))}
                </ol>
              </div>
            </div>
          </div>

          <div className="field-notes-block" data-reveal="" aria-labelledby="field-notes-title">
            <div className="field-notes-head">
              <span className="tag" id="field-notes-title">
                {PORTFOLIO_COPY.about.fieldNotesTitle}
              </span>
            </div>
            <ul className="field-notes-list">
              {PORTFOLIO_COPY.about.fieldNotes.map((note, index) => (
                <li key={note} className="field-note-item">
                  <span className="field-note-idx">{String(index + 1).padStart(2, "0")}</span>
                  <p>{note}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="experience-block" id="experience" aria-labelledby="experience-title">
            <div className="exp-head" data-reveal="">
              <span className="chip">Experience &amp; education</span>
              <h3 id="experience-title" className="mis">
                Timeline of <em>independent work.</em>
              </h3>
            </div>

            <ol className="timeline-list">
              {PORTFOLIO_COPY.about.timeline.map((item, idx) => (
                <li
                  key={item.title}
                  className="timeline-item"
                  data-reveal=""
                  style={{ ["--reveal-delay" as string]: `${idx * 55}ms` }}
                >
                  <span className="timeline-date">{item.date}</span>
                  <div className="timeline-content">
                    <h4>{item.title}</h4>
                    <p>{item.note}</p>
                    <p className="timeline-tools">{item.tools}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="sec resume-sec" id="resume" aria-labelledby="resume-title">
        <div className="container resume-grid">
          <div className="resume-copy">
            <span className="chip" data-reveal="">
              {PORTFOLIO_COPY.resume.eyebrow}
            </span>
            <h2 id="resume-title" className="mis" data-reveal="">
              {PORTFOLIO_COPY.resume.headingBefore} <em>{PORTFOLIO_COPY.resume.headingAccent}</em>
            </h2>
            <p className="lede" data-reveal="">
              {PORTFOLIO_COPY.resume.sub}
            </p>
            <div className="resume-actions" data-reveal="">
              <button
                ref={resumeBtnRef}
                type="button"
                className="btn solid"
                aria-haspopup="dialog"
                onClick={() => {
                  onPlayClick();
                  setResumeOpen(true);
                }}
              >
                <span>View résumé</span>
                <FileText size={16} aria-hidden="true" />
              </button>

              <a
                className="btn"
                href={PORTFOLIO_BRAND.resumePath}
                download
                onClick={() => onPlayClick()}
              >
                <span>Download PDF</span>
                <Download size={16} aria-hidden="true" />
              </a>

              <button type="button" className="btn ghost" onClick={handleCopyResume}>
                <span>
                  {copyStatus === "copied"
                    ? "Copied to clipboard."
                    : copyStatus === "error"
                      ? "Couldn't copy. Try downloading the PDF instead."
                      : "Copy résumé text"}
                </span>
                {copyStatus === "copied" ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
              </button>
            </div>
            <p className="resume-note" role="status" aria-live="polite">
              {PORTFOLIO_COPY.resume.note}
            </p>
          </div>

          <div className="resume-proof" aria-hidden="true" data-reveal="">
            <i className="tape t1" />
            <div className="resume-proof-top">
              <span>RÉSUMÉ / PDF</span>
              <span>IEM KOLKATA</span>
            </div>
            <p className="resume-monogram">
              SM<span>.</span>
            </p>
            <div className="resume-proof-tags">
              <span>Education</span>
              <span>Projects</span>
              <span>Technical skills</span>
            </div>
            <p className="resume-proof-foot">{PORTFOLIO_BRAND.name.toUpperCase()}</p>
          </div>
        </div>

        <dialog
          ref={resumeDialogRef}
          className="pw-dialog"
          aria-labelledby="resumeDialogTitle"
          onClose={() => {
            setResumeOpen(false);
            resumeBtnRef.current?.focus({ preventScroll: true });
          }}
          onKeyDown={(e) => {
            if (e.key !== "Tab" || !resumeDialogRef.current) return;
            const focusables = Array.from(
              resumeDialogRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
            ).filter((n) => n.offsetParent !== null);
            if (!focusables.length) return;
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            if (e.shiftKey && document.activeElement === first) {
              e.preventDefault();
              last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
              e.preventDefault();
              first.focus();
            }
          }}
          onPointerDown={(e) => {
            outsideClickRef.current = e.target === e.currentTarget;
          }}
          onClick={(e) => {
            if (outsideClickRef.current && e.target === e.currentTarget) {
              resumeDialogRef.current?.close();
            }
            outsideClickRef.current = false;
          }}
        >
          <div className="pw-dialog-in">
            <header className="pw-dialog-head">
              <div>
                <span className="spec">ATS Transcript · PDF Proof</span>
                <h2 id="resumeDialogTitle">{PORTFOLIO_BRAND.name}</h2>
              </div>
              <button
                type="button"
                className="x"
                autoFocus
                aria-label="Close résumé"
                onClick={() => resumeDialogRef.current?.close()}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </header>

            <div className="resume-transcript">
              <p className="resume-sub-line">{PORTFOLIO_COPY.resume.subtitle}</p>
              <p className="resume-contact-line">{PORTFOLIO_COPY.resume.contact}</p>
              {PORTFOLIO_COPY.resume.sections.map((sec) => (
                <section key={sec.title} className="resume-sec-item">
                  <h3>{sec.title}</h3>
                  <p>{sec.text}</p>
                </section>
              ))}
            </div>

            <div className="pw-dialog-links">
              <a className="btn solid" href={PORTFOLIO_BRAND.resumePath} target="_blank" rel="noreferrer">
                <span>Open PDF in browser</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a className="btn" href={PORTFOLIO_BRAND.resumePath} download>
                <span>Download PDF</span>
                <Download size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </dialog>
      </section>
    </>
  );
}
