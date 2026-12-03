import { PORTFOLIO_COPY } from "@/lib/presswork";

export function FaqSection() {
  return (
    <section className="sec faq" id="faq" aria-labelledby="faqH">
      <div className="container faq-grid">
        <header className="sec-head">
          <span className="chip" data-reveal="">
            {PORTFOLIO_COPY.faq.eyebrow}
          </span>
          <h2 id="faqH" className="mis" data-reveal="">
            {PORTFOLIO_COPY.faq.headingBefore} <em>{PORTFOLIO_COPY.faq.headingAccent}</em>
          </h2>
        </header>

        <div className="faq-list" id="faqList">
          {PORTFOLIO_COPY.faq.items.map((item, idx) => (
            <details
              key={item.q}
              name="faq"
              open={idx === 0}
              data-reveal=""
              style={{ ["--reveal-delay" as string]: `${idx * 50}ms` }}
            >
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
