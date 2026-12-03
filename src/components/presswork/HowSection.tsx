import { PORTFOLIO_COPY } from "@/lib/presswork";
import { StepDiagram } from "./RisoArt";

const STEP_ARTS: Array<"split" | "drum" | "pass"> = ["split", "drum", "pass"];

export function HowSection() {
  return (
    <section className="sec how" id="approach" aria-labelledby="approach-title">
      <div className="container">
        <header className="sec-head">
          <span className="chip" data-reveal="">
            {PORTFOLIO_COPY.approach.eyebrow}
          </span>
          <h2 id="approach-title" className="mis" data-reveal="">
            {PORTFOLIO_COPY.approach.headingBefore} <em>{PORTFOLIO_COPY.approach.headingAccent}</em>
          </h2>
          <p className="lede" data-reveal="">
            {PORTFOLIO_COPY.approach.sub}
          </p>
        </header>

        <ol className="steps" id="steps">
          {PORTFOLIO_COPY.approach.steps.map((step, idx) => (
            <li
              key={step.title}
              className="step"
              data-reveal=""
              style={{ ["--reveal-delay" as string]: `${idx * 70}ms` }}
            >
              <div className="card">
                <div className="step-art">
                  <StepDiagram art={STEP_ARTS[idx] ?? "split"} uid={String(idx)} />
                </div>
                <div className="step-n" aria-hidden="true">
                  0{idx + 1}
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <p className="step-flow" aria-label={`Stages: ${step.stages.join(", ")}`}>
                  {step.stages.join(" → ")}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
