import { getCopy } from "@/lib/cms";
import { CheckIcon } from "./icons";
import { Reveal } from "./reveal";
import "./later-sections.css";

export async function WhyVibrancy() {
  const copy = (await getCopy("home")).difference;
  return (
    <section className="dif" id="difference">
      <div className="vd-container dif-inner">
        <div className="dif-left">
          <Reveal>
            <p className="vd-eyebrow">{copy.label}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="vd-h2 dif-title">
              {copy.title}
              <br />
              <span className="vd-grad">{copy.highlight}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="vd-body dif-copy">{copy.text}</p>
          </Reveal>
        </div>

        <Reveal delay={0.12} y={30} className="dif-table-wrap">
          <div className="dif-table">
            <span className="dif-highlight" aria-hidden="true" />
            <div className="dif-head">
              <span />
              <span>{copy.typicalName}</span>
              <span>{copy.ourName}</span>
            </div>
            {copy.rows.map((row, index) => (
              <div className="dif-row" key={index}>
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
