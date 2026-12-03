import { getImageProps } from "next/image";
import { ArrowUpRight, Plus } from "lucide-react";
import { projects, type Project } from "@/lib/portfolio";
import { PortfolioDialog } from "./Dialog";

function ProjectImage({ project, sizes }: { project: Project; sizes: string }) {
  const { props } = getImageProps({ src: project.image, alt: project.imageAlt, fill: true, sizes });
  // Next generates the responsive optimized URLs server-side; the image has no client behaviour.
  // eslint-disable-next-line @next/next/no-img-element
  return <img {...props} alt={project.imageAlt} />;
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="project-links">
      {project.website && (
        <a href={project.website} target="_blank" rel="noreferrer" aria-label={`${project.name} live demo (opens in a new tab)`}>
          Live demo <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      )}
      {project.source && (
        <a href={project.source} target="_blank" rel="noreferrer" aria-label={`${project.name} source code (opens in a new tab)`}>
          Source code <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

function ProjectEntry({ project, index }: { project: Project; index: number }) {
  return (
    <article className={`project-entry ${index === 0 ? "project-feature" : ""}`} id={project.id} aria-labelledby={`${project.id}-title`} data-reveal>
      <div className="project-image">
        <PortfolioDialog id={`${project.id}-preview`} title={project.name} closeLabel="Close project"
          triggerClass="project-trigger" label={`Explore project: ${project.name}`}
          trigger={
            <>
              <span className="project-frame">
                <ProjectImage project={project}
                  sizes={index === 0 ? "(max-width: 760px) 92vw, 62vw" : "(max-width: 760px) 92vw, 42vw"} />
                <span className="project-screen" aria-hidden="true" />
              </span>
              <span className="project-caption mono"><span>Explore project</span><Plus size={19} aria-hidden="true" /></span>
            </>
          }>
          <div className="dialog-media project-frame">
            <ProjectImage project={project} sizes="(max-width: 980px) 95vw, 900px" />
          </div>
          <div className="project-overview">
            <div><h3>Project overview</h3><p>{project.detail}</p></div>
            <div><h3>Technologies used</h3><ul className="tech-list">{project.stack.map((tool) => <li key={tool}>{tool}</li>)}</ul></div>
          </div>
          <ProjectLinks project={project} />
        </PortfolioDialog>
      </div>
      <div className="project-copy">
        <p className="project-index mono">0{index + 1} <span>/</span> {project.category}</p>
        <h3 id={`${project.id}-title`}>{project.name}</h3>
        <p className="project-line">{project.description}</p>
        <p>{project.detail}</p>
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

export function SelectedWork() {
  return (
    <section className="section wrap" id="projects" tabIndex={-1} aria-labelledby="work-title">
      <div className="section-index mono"><span>INDEX / 01</span><span>Selected work</span></div>
      <div className="section-heading grid">
        <h2 id="work-title">Things I&apos;ve built.<br /><em>Things I&apos;ve learned.</em></h2>
        <p>A collection of independent projects, experiments and software built around problems worth solving.</p>
      </div>
      <div className="project-grid grid">
        {projects.map((project, index) => <ProjectEntry project={project} index={index} key={project.id} />)}
      </div>
    </section>
  );
}
