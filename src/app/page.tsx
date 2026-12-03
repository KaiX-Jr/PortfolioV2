import { ArrowUp, ArrowUpRight } from "lucide-react";
import { PortfolioHeader } from "@/components/portfolio/Header";
import { PortfolioHero } from "@/components/portfolio/Hero";
import { SelectedWork } from "@/components/portfolio/Work";
import { About, Approach, Capabilities, Questions } from "@/components/portfolio/Editorial";
import { Resume } from "@/components/portfolio/Resume";
import { PortfolioContact } from "@/components/portfolio/Contact";
import { email, name, projects, siteUrl, socialLinks } from "@/lib/portfolio";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}#person`,
      name,
      alternateName: "KaiX-Jr",
      url: siteUrl,
      sameAs: socialLinks.map(({ href }) => href),
    },
    ...projects.map((project) => ({
      "@type": "CreativeWork",
      name: project.name,
      description: project.detail,
      url: project.website ?? `${siteUrl}#${project.id}`,
      image: new URL(project.image, siteUrl).href,
      author: { "@id": `${siteUrl}#person` },
    })),
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <a className="skip-link" href="#main">Skip to content</a>
      <PortfolioHeader />
      <main id="main" tabIndex={-1}>
        <PortfolioHero />
        <SelectedWork />
        <Capabilities />
        <Approach />
        <About />
        <Resume />
        <PortfolioContact />
        <Questions />
      </main>
      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-top">
            <h2>That&apos;s the work.<br /><em>For now.</em></h2>
            <a className="button secondary" href="#top">Back to top <ArrowUp size={17} aria-hidden="true" /></a>
          </div>
          <div className="footer-links">
            {socialLinks.map(({ label, href }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer">
                {label} <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ))}
            <a href={`mailto:${email}`}>Email <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
          <div className="footer-bottom mono">
            <span>© {new Date().getUTCFullYear()} SWAPNONEEL MONDAL</span>
            <span>Designed with intention. Built with curiosity.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
