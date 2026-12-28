import { getCopy, getSite } from "@/lib/cms";
import { decimalsOf } from "@/lib/decimals";
import { AnimatedCounter } from "./animated-counter";
import { ArrowRight } from "./icons";
import { Reveal } from "./reveal";
import "./work-ai-results.css";

const tones = ["blue", "violet", "sky"];

export async function Results() {
  const [{ results }, { resultsHead: copy }] = await Promise.all([
    getSite(),
    getCopy("home"),
  ]);
  if (results.length === 0) return null;
  return (
    <section className="res" id="results">
      <div className="vd-container">
        <div className="res-head">
          <div>
            <Reveal>
              <p className="vd-eyebrow">{copy.label}</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="vd-h2 res-title">
                {copy.title}
                <br />
                <span className="vd-grad">{copy.highlight}</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <a className="work-all" href="#work">
              {copy.button}
              <ArrowRight width={15} height={15} />
            </a>
          </Reveal>
        </div>

        <div className="res-grid">
          {results.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08} className="res-cell">
              <article
                className={`res-card res-tone-${tones[index % tones.length]}`}
              >
                <div className="res-cover">
                  <span className="res-blob res-blob-a" aria-hidden="true" />
                  <span className="res-blob res-blob-b" aria-hidden="true" />
                  <span className="res-flutes" aria-hidden="true" />
                  <span className="res-grain" aria-hidden="true" />
                  <div className="res-metric">
                    <div className="res-metric-value">
                      <AnimatedCounter
                        value={item.value}
                        prefix={item.prefix}
                        suffix={item.suffix}
                        decimals={decimalsOf(item.value)}
                        duration={1.8}
                      />
                    </div>
                    <div className="res-metric-label">{item.metric}</div>
                  </div>
                </div>
                <div className="res-body">
                  <p className="res-industry">{item.industry}</p>
                  <h3 className="res-card-title">{item.title}</h3>
                  <div className="res-tags">
                    {item.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
