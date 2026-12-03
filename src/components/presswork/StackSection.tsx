import { PORTFOLIO_COPY } from "@/lib/presswork";

export function StackSection() {
  return (
    <section className="sec stack-sec" id="stack" aria-labelledby="stack-title">
      <div className="container faq-grid">
        <header className="sec-head">
          <span className="chip" data-reveal="">
            {PORTFOLIO_COPY.stack.eyebrow}
          </span>
          <h2 id="stack-title" className="mis" data-reveal="">
            {PORTFOLIO_COPY.stack.headingBefore} <em>{PORTFOLIO_COPY.stack.headingAccent}</em>
          </h2>
          <p className="lede" data-reveal="">
            {PORTFOLIO_COPY.stack.sub}
          </p>
        </header>

        <div className="faq-list stack-list">
          {PORTFOLIO_COPY.stack.groups.map((group, idx) => (
            <details
              key={group.name}
              open={idx === 0}
              data-reveal=""
              style={{ ["--reveal-delay" as string]: `${idx * 50}ms` }}
            >
              <summary>
                <span>
                  <span className="stack-idx">0{idx + 1}</span> {group.name}
                </span>
              </summary>
              <div className="stack-body">
                <p>{group.description}</p>
                <ul className="tech-pills" aria-label={`${group.name} tools`}>
                  {group.tools.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

