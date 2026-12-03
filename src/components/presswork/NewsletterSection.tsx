"use client";

import { ArrowUpRight, Download } from "lucide-react";
import { PORTFOLIO_BRAND, PORTFOLIO_COPY } from "@/lib/presswork";

export function NewsletterSection({ onPlayClick }: { onPlayClick: () => void }) {
  const github = PORTFOLIO_COPY.footer.socials.find((s) => s.label === "GitHub");

  return (
    <section className="news" id="collaborate" aria-labelledby="newsH">
      <div className="container news-in">
        <div>
          <span className="chip ink" data-reveal="">
            {PORTFOLIO_COPY.closing.eyebrow}
          </span>
          <h2 id="newsH" data-reveal="">
            {PORTFOLIO_COPY.closing.headingBefore} <em>{PORTFOLIO_COPY.closing.headingAccent}</em>
          </h2>
          <p className="lede" data-reveal="">
            {PORTFOLIO_COPY.closing.sub}
          </p>
        </div>

        <div className="closing-cta" data-reveal="">
          <a
            className="btn solid dark"
            href={`mailto:${PORTFOLIO_BRAND.email}`}
            onClick={() => onPlayClick()}
          >
            <span>Email Swapnoneel</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>

          {github && (
            <a
              className="btn"
              href={github.href}
              target="_blank"
              rel="noreferrer"
              onClick={() => onPlayClick()}
            >
              <span>GitHub</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}

          <a
            className="btn"
            href={PORTFOLIO_BRAND.resumePath}
            download
            onClick={() => onPlayClick()}
          >
            <span>Download résumé</span>
            <Download size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
