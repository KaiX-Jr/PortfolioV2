import { ArrowUpRight, Download, FileText } from "lucide-react";
import { name, resumePath } from "@/lib/portfolio";
import { resumeContact, resumeSections, resumeSubtitle } from "@/lib/resume";
import { CopyButton } from "./CopyButton";
import { PortfolioDialog } from "./Dialog";

const transcript = [name.toUpperCase(), resumeSubtitle, resumeContact, ...resumeSections.map(({ title, text }) => `${title.toUpperCase()}\n${text}`)].join("\n\n");

export function Resume() {
  return (
    <section className="section wrap" id="resume" tabIndex={-1} aria-labelledby="resume-title">
      <div className="section-index mono"><span>INDEX / 05</span><span>Interactive résumé</span></div>
      <div className="grid resume-layout">
        <div className="editorial-copy">
          <h2 id="resume-title">The condensed<br /><em>version of me.</em></h2>
          <p>Projects, education and technical experience. All in one document.</p>
          <div className="actions">
            <PortfolioDialog id="resume-preview" title="Résumé" triggerClass="button primary" closeLabel="Close résumé"
              trigger={<>View résumé <FileText size={17} aria-hidden="true" /></>}>
              <div className="resume-transcript">
                <h3>{name}</h3>
                <p>{resumeSubtitle}</p>
                <p className="resume-contact">{resumeContact}</p>
                {resumeSections.map(({ title, text }) => (
                  <section key={title}><h4>{title}</h4><p>{text}</p></section>
                ))}
              </div>
              <a className="button secondary" href={resumePath} target="_blank" rel="noreferrer">
                Open PDF in browser <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </PortfolioDialog>
            <a href={resumePath} className="button secondary" download>Download PDF <Download size={17} aria-hidden="true" /></a>
            <CopyButton text={transcript} label="Copy résumé text" success="Copied to clipboard." failure="Couldn’t copy. Try downloading the PDF instead." />
          </div>
          <p className="resume-note">This PDF predates Verselyr. See <a href="#experience">Experience</a> for the latest project timeline.</p>
        </div>
        <div className="resume-sheet" aria-hidden="true" data-reveal>
          <span className="mono">RÉSUMÉ / PDF</span>
          <span className="resume-sheet-name">SM<span>.</span></span>
          <div><span>Education</span><span>Projects</span><span>Technical skills</span></div>
          <span className="mono">SWAPNONEEL MONDAL</span>
        </div>
      </div>
    </section>
  );
}
