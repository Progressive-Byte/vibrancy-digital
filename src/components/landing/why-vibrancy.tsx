import { comparisonRows } from "@/lib/content";
import { CheckIcon } from "./icons";
import { Reveal } from "./reveal";
import "./later-sections.css";

export function WhyVibrancy() {
  return (
    <section className="dif" id="difference">
      <div className="vd-container dif-inner">
        <div className="dif-left">
          <Reveal>
            <p className="vd-eyebrow">(08) THE DIFFERENCE</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="vd-h2 dif-title">
              Not another
              <br />
              <span className="vd-grad">agency.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="vd-body dif-copy">
              We were built inside a software company. We understand products,
              pricing, onboarding and churn — not just impressions and clicks.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.12} y={30} className="dif-table-wrap">
          <div className="dif-table">
            <span className="dif-highlight" aria-hidden="true" />
            <div className="dif-head">
              <span />
              <span>Typical agency</span>
              <span>Vibrancy Digital</span>
            </div>
            {comparisonRows.map((row) => (
              <div className="dif-row" key={row.label}>
                <span className="dif-label">{row.label}</span>
                <span className="dif-typical">
                  <i aria-hidden="true">✕</i>
                  {row.typical}
                </span>
                <span className="dif-ours">
                  <i className="dif-tick" aria-hidden="true">
                    <CheckIcon width={16} height={16} />
                  </i>
                  {row.vibrancy}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
