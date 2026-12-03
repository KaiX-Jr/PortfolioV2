import { ArrowDown, Download } from "lucide-react";
import { resumePath } from "@/lib/portfolio";
import { SignalField } from "./SignalField";

export function PortfolioHero() {
  return (
    <section className="hero wrap" id="top" aria-labelledby="hero-title">
      <div className="hero-margin mono">
        <span>PORTFOLIO / VOL. 03</span>
        <span><i aria-hidden="true" /> KOLKATA, INDIA</span>
      </div>
      <div className="hero-layout grid">
        <div className="hero-copy">
          <h1 id="hero-title">I build things<br />for the digital<br /><em>world.</em></h1>
          <p className="hero-statement">Software engineer in the making.<br />Creative developer by choice.</p>
          <p className="hero-intro">I&apos;m Swapnoneel Mondal, a computer science student at IEM Kolkata, exploring the intersection of software, design and interactive technology.</p>
          <div className="actions">
            <a className="button primary" href="#projects">Explore my work <ArrowDown size={17} aria-hidden="true" /></a>
            <a className="button secondary" href={resumePath} download>Download résumé <Download size={17} aria-hidden="true" /></a>
          </div>
        </div>
        <SignalField />
      </div>
      <div className="hero-note mono">
        <a href="#projects">Scroll to explore <ArrowDown size={14} aria-hidden="true" /></a>
        <span>Built to be used. Designed to be felt.</span>
      </div>
    </section>
  );
}
