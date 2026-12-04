"use client";

import { useEffect, useRef, useState } from "react";
import { getImageProps } from "next/image";
import { ArrowUpRight, Plus, X } from "lucide-react";
import { projects, type Project } from "@/lib/portfolio";
import {
  PORTFOLIO_COPY,
  PROJECT_BACKSTORIES,
  PROJECT_FILTERS,
  matchesProjectFilter,
  type ProjectFilter,
} from "@/lib/presswork";
import { ProjectDiagramArt } from "./RisoArt";

function ProjectVisual({ project, sizes }: { project: Project; sizes: string }) {
  if (project.id === "logisimulate" || project.id === "datapredict-ml") {
    return <ProjectDiagramArt id={project.id} />;
  }
  const { props } = getImageProps({
    src: project.image,
    alt: project.imageAlt,
    fill: true,
    sizes,
  });
  // eslint-disable-next-line @next/next/no-img-element
  return <img {...props} alt={project.imageAlt} />;
}

export function ShopSection({ onPlayClick }: { onPlayClick: () => void }) {
  const [filter, setFilter] = useState<ProjectFilter>("All work");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const gridRef = useRef<HTMLUListElement | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const outsideClickRef = useRef(false);

  const visibleProjects = projects.filter((p) => matchesProjectFilter(p, filter));

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const grid = gridRef.current;
    if (!grid) return;

    let rafId = 0;
    let pending: { el: HTMLElement; x: number; y: number } | null = null;

    const onMove = (e: PointerEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      const art = target?.closest(".p-card")?.querySelector<HTMLElement>(".art");
      if (!art) return;
      const rect = art.getBoundingClientRect();
      const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
      const y = Math.max(0, Math.min(rect.height, e.clientY - rect.top));
      pending = { el: art, x, y };
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          if (pending) {
            pending.el.style.setProperty("--lx", `${pending.x}px`);
            pending.el.style.setProperty("--ly", `${pending.y}px`);
          }
        });
      }
    };

    const onOut = (e: PointerEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      const card = target?.closest(".p-card");
      if (!card || (e.relatedTarget instanceof Node && card.contains(e.relatedTarget))) return;
      const art = card.querySelector<HTMLElement>(".art");
      pending = null;
      art?.style.removeProperty("--lx");
      art?.style.removeProperty("--ly");
    };

    grid.addEventListener("pointermove", onMove, { passive: true });
    grid.addEventListener("pointerout", onOut);
    return () => {
      cancelAnimationFrame(rafId);
      grid.removeEventListener("pointermove", onMove);
      grid.removeEventListener("pointerout", onOut);
    };
  }, []);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (activeProject) {
      if (!dlg.open) dlg.showModal();
    } else if (dlg.open) {
      dlg.close();
    }
  }, [activeProject]);

  const openProjectModal = (project: Project, btn: HTMLButtonElement) => {
    onPlayClick();
    triggerRef.current = btn;
    setActiveProject(project);
  };

  return (
    <section className="sec shop" id="projects" aria-labelledby="work-title" tabIndex={-1}>
      <div className="container">
        <header className="sec-head">
          <span className="chip" data-reveal="">
            {PORTFOLIO_COPY.work.eyebrow}
          </span>
          <h2 id="work-title" className="mis" data-reveal="">
            {PORTFOLIO_COPY.work.headingBefore} <em>{PORTFOLIO_COPY.work.headingAccent}</em>
          </h2>
          <p className="lede" data-reveal="">
            {PORTFOLIO_COPY.work.sub}
          </p>
        </header>

        <div className="filter-bar" role="region" aria-label="Filter projects by category">
          <div className="filter-pills">
            {PROJECT_FILTERS.map((cat) => {
              const selected = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  className={`filter-pill${selected ? " active" : ""}`}
                  aria-pressed={selected}
                  onClick={() => {
                    onPlayClick();
                    setFilter(cat);
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
          <p className="filter-count" aria-live="polite">
            Showing {visibleProjects.length} of {projects.length} projects
          </p>
        </div>

        <ul className="grid project-cards" id="grid" ref={gridRef}>
          {visibleProjects.map((project, idx) => {
            const isFeatured = filter === "All work" && idx === 0;
            return (
              <li key={project.id} className={isFeatured ? "project-span-2" : undefined} data-reveal="in">
                <article className="p-card" id={project.id} data-id={project.id}>
                  <span className="tag">{isFeatured ? "Featured · 01" : `0${projects.indexOf(project) + 1}`}</span>
                  <div className="art project-shot">
                    <ProjectVisual
                      project={project}
                      sizes={isFeatured ? "(max-width: 760px) 92vw, 62vw" : "(max-width: 760px) 92vw, 36vw"}
                    />
                    <span className="shot-tint" aria-hidden="true" />
                    <span className="loupe" aria-hidden="true" />
                    <span className="ring" aria-hidden="true" />
                    <button
                      type="button"
                      className="project-shot-trigger"
                      aria-label={`Explore project: ${project.name}`}
                      aria-haspopup="dialog"
                      onClick={(e) => openProjectModal(project, e.currentTarget)}
                    />
                  </div>

                  <div className="p-body">
                    <div className="p-top">
                      <h3>{project.name}</h3>
                    </div>
                    <span className="spec">{project.category}</span>
                    <p className="project-tagline">{project.description}</p>
                    <p>{project.detail}</p>

                    <ul className="tech-pills" aria-label={`${project.name} technologies`}>
                      {project.stack.map((tech) => (
                        <li key={tech}>{tech}</li>
                      ))}
                    </ul>

                    <div className="p-buy project-actions">
                      <button
                        className="btn solid add"
                        type="button"
                        aria-haspopup="dialog"
                        onClick={(e) => openProjectModal(project, e.currentTarget)}
                      >
                        <span>{PORTFOLIO_COPY.work.explore}</span>
                        <Plus size={16} aria-hidden="true" />
                      </button>

                      {project.website && (
                        <a
                          className="btn ghost small"
                          href={project.website}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.name} live demo (opens in a new tab)`}
                        >
                          <span>Live demo</span>
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      )}

                      {project.source && (
                        <a
                          className="btn ghost small"
                          href={project.source}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.name} source code (opens in a new tab)`}
                        >
                          <span>Source code</span>
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        className="pw-dialog"
        aria-labelledby="projDialogTitle"
        onClose={() => {
          setActiveProject(null);
          triggerRef.current?.focus({ preventScroll: true });
        }}
        onKeyDown={(e) => {
          if (e.key !== "Tab" || !dialogRef.current) return;
          const focusables = Array.from(
            dialogRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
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
            dialogRef.current?.close();
          }
          outsideClickRef.current = false;
        }}
      >
        {activeProject && (
          <div className="pw-dialog-in">
            <header className="pw-dialog-head">
              <div>
                <span className="spec">{activeProject.category}</span>
                <h2 id="projDialogTitle">{activeProject.name}</h2>
              </div>
              <button
                type="button"
                className="x"
                autoFocus
                aria-label="Close project"
                onClick={() => dialogRef.current?.close()}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </header>

            <div className="pw-dialog-media">
              <ProjectVisual project={activeProject} sizes="(max-width: 980px) 94vw, 860px" />
            </div>

            <div className="pw-dialog-grid">
              <div>
                <h3>Project overview</h3>
                <p>{activeProject.detail}</p>
              </div>
              <div>
                <h3>Technologies used</h3>
                <ul className="tech-pills">
                  {activeProject.stack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </div>
              {PROJECT_BACKSTORIES[activeProject.id] && (
                <div className="pw-dialog-backstory">
                  <div>
                    <h3>Why I built it</h3>
                    <p>{PROJECT_BACKSTORIES[activeProject.id].why}</p>
                  </div>
                  <div>
                    <h3>Engineering challenge</h3>
                    <p>{PROJECT_BACKSTORIES[activeProject.id].challenge}</p>
                  </div>
                </div>
              )}
            </div>

            {(activeProject.website || activeProject.source) && (
              <div className="pw-dialog-links">
                {activeProject.website && (
                  <a
                    className="btn solid"
                    href={activeProject.website}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${activeProject.name} live demo (opens in a new tab)`}
                  >
                    <span>Live demo</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}
                {activeProject.source && (
                  <a
                    className="btn"
                    href={activeProject.source}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${activeProject.name} source code (opens in a new tab)`}
                  >
                    <span>Source code</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>
        )}
      </dialog>
    </section>
  );
}
