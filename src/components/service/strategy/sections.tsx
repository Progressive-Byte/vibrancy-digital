import Image from "next/image";
import { ArrowUpRight } from "@/components/landing/icons";
import { Reveal } from "@/components/landing/reveal";
import {
  planContents,
  planFunnel,
  strategyMoves,
  strategyOptions,
  strategySteps,
} from "@/lib/strategy-page";
import { CaseStudy } from "../case-study";
import { type Pain, PainCards, PainLines } from "../pain-cards";
import { SectionHead } from "../section-head";
import { Steps } from "../steps";
import "./strategy.css";

/* ---------- The problem ---------- */

const pains: Pain[] = [
  {
    who: "Founder · B2B SaaS",
    quote: "“We spend more every quarter. Pipeline hasn’t moved.”",
    fix: "Funnel & unit-economics audit",
    art: (
      <>
        <PainLines src="/images/strategy/spend-flat.svg" />
        <span className="sp-pill is-bad" style={{ left: 118, top: 16 }}>
          Spend ↑
        </span>
        <span className="sp-pill" style={{ left: 112, top: 112 }}>
          Pipeline →
        </span>
      </>
    ),
  },
  {
    who: "Head of Growth · Mobile app",
    quote: "“Installs are up. Retention isn’t.”",
    fix: "Activation & retention plan",
    art: (
      <>
        <PainLines src="/images/strategy/installs-retention.svg" />
        <span className="sp-pill is-bad" style={{ left: 118, top: 16 }}>
          Installs ↑
        </span>
        <span className="sp-pill" style={{ left: 104, top: 110 }}>
          Retention ↓
        </span>
      </>
    ),
  },
  {
    who: "VP Marketing · SaaS",
    quote: "“I can’t show the board which channel actually works.”",
    fix: "Measurement plan",
    art: (
      <div className="st-donut">
        <Image
          src="/images/strategy/donut.svg"
          alt=""
          width={110}
          height={110}
          unoptimized
        />
        <b>?</b>
        <span className="sp-pill is-plain">Which channel?</span>
      </div>
    ),
  },
  {
    who: "CMO · Software",
    quote: "“ChatGPT recommends our competitors. Not us.”",
    fix: "SEO + AI visibility baseline",
    art: (
      <div className="sp-serp st-answer">
        <p className="sp-label">AI answer</p>
        <span>1&ensp;Rival</span>
        <span>2&ensp;Other Co.</span>
        <span>3&ensp;Third Co.</span>
        <span className="sp-you">You — not mentioned</span>
      </div>
    ),
  },
];

export function StrategyProblems() {
  return (
    <section className="sp-section is-tall">
      <div className="vd-container">
        <SectionHead label="The problem" title="Sound" highlight="familiar?">
          <p className="sp-side" style={{ maxWidth: 460 }}>
            Most growth problems aren’t channel problems. They’re planning
            problems — spend follows habit, not evidence. Each of these maps to
            a part of your plan.
          </p>
        </SectionHead>
        <PainCards pains={pains} fixLabel="Fixed in your plan" />
      </div>
    </section>
  );
}

/* ---------- What you get ---------- */

export function StrategyPlan() {
  return (
    <section className="sp-section">
      <div className="vd-container">
        <SectionHead
          label="What you get"
          title="Your growth plan,"
          highlight="itemised."
        >
          <p className="sp-side" style={{ maxWidth: 440 }}>
            Not a deck of ideas. A working document you run your quarter from —
            yours to keep, whether or not we execute it.
          </p>
        </SectionHead>
        <div className="st-plan">
          <Reveal className="st-desk">
            <div
              role="img"
              aria-label="Three pages of a sample growth plan: the cover, a funnel audit that marks activation as the biggest leak, and a measurement dashboard."
            >
              <Image
                className="st-desk-panel"
                src="/images/strategy/panel.webp"
                alt=""
                fill
                sizes="(max-width: 1100px) 100vw, 700px"
              />
              <div className="st-page is-measure">
                <p>
                  <span>P.11</span> Measurement
                </p>
                <Image
                  src="/images/strategy/dashboard.webp"
                  alt=""
                  width={1680}
                  height={935}
                  sizes="(max-width: 700px) 80vw, 400px"
                />
              </div>
              <div className="st-page is-funnel">
                <p>
                  <span>P.03</span> Funnel audit
                </p>
                <em>Biggest leak · −63%</em>
                <ul>
                  {planFunnel.map((stage) => (
                    <li key={stage.name}>
                      <span>{stage.name}</span>
                      <i
                        className={stage.leak ? "is-leak" : ""}
                        style={{ width: `calc(${stage.bar} * var(--u))` }}
                      />
                      <b>{stage.count.toLocaleString("en-US")}</b>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="st-page is-cover">
                <Image
                  className="st-cover-glow"
                  src="/images/strategy/cover-glow.svg"
                  alt=""
                  width={440}
                  height={440}
                  unoptimized
                />
                <p className="st-cover-brand">Vibrancy Digital</p>
                <p className="st-cover-label">Growth plan · Q1</p>
                <p className="st-cover-title">
                  Where your next
                  <br />
                  dollar goes.
                </p>
                <p className="st-cover-note">
                  Prepared for your team · 12 pages
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal className="st-contents" delay={0.1}>
            <h3>Inside your plan</h3>
            <ul>
              {planContents.map((item) => (
                <li key={item.page}>
                  <span>{item.page}</span>
                  <div>
                    <b>{item.title}</b> <span>{item.text}</span>
                  </div>
                </li>
              ))}
            </ul>
            <p>
              <span>Delivered end of week 2</span>
              <span>Yours to keep</span>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- Sample plan ---------- */

function Meter({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>
        <span className="sr-only">{value} out of 5</span>
        {[1, 2, 3, 4, 5].map((step) => (
          <i key={step} className={step <= value ? "is-on" : ""} />
        ))}
      </dd>
    </div>
  );
}

export function StrategyMoves() {
  return (
    <section className="st-moves" id="sample-plan">
      <div className="vd-container">
        <div className="st-moves-panel">
          <SectionHead
            label="Sample plan"
            title="Your first three"
            highlight="moves, ranked."
          >
            <p className="sp-side" style={{ maxWidth: 420 }}>
              Every plan ends with a ranked list of moves. The top three ship in
              the first month.
            </p>
          </SectionHead>
          <ol>
            {strategyMoves.map((move, index) => (
              <li key={move.title}>
                <Reveal
                  className={`st-move ${index === 0 ? "is-first" : ""}`}
                  delay={index * 0.08}
                >
                  <div className="st-move-top">
                    <b
                      className={index === 0 ? "vd-grad" : ""}
                      aria-hidden="true"
                    >
                      {index + 1}
                    </b>
                    <span>{move.when}</span>
                  </div>
                  <h3>{move.title}</h3>
                  <p>{move.text}</p>
                  <dl>
                    <Meter label="Impact" value={move.impact} />
                    <Meter label="Effort" value={move.effort} />
                  </dl>
                </Reveal>
              </li>
            ))}
          </ol>
          <div className="st-moves-foot">
            <p className="sp-label">Sample · Your plan ranks your own moves</p>
            <a className="vd-btn vd-btn-primary" href="#contact">
              Get a plan like this for your product
              <ArrowUpRight width={16} height={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- How it works ---------- */

export function StrategySteps() {
  return (
    <section className="sp-section is-tall">
      <div className="vd-container">
        <SectionHead
          label="How it works"
          title="From audit to action,"
          highlight="in 90 days."
        >
          <p className="sp-side" style={{ maxWidth: 400 }}>
            Then month-to-month. No 12-month lock-in — if the plan isn’t earning
            its keep, you can walk.
          </p>
        </SectionHead>
        <Steps steps={strategySteps}>
          <b>Your time:</b> about 3 hours in week 1, then 30 minutes a week.
        </Steps>
      </div>
    </section>
  );
}

/* ---------- Your options ---------- */

export function StrategyOptions() {
  return (
    <section className="sp-section is-close">
      <div className="vd-container">
        <SectionHead
          label="Your options"
          title="Hire, agency,"
          highlight="or a plan that ships?"
        >
          <p className="sp-side" style={{ maxWidth: 470 }}>
            Most teams weigh three routes. Here’s how they compare on what
            matters.
          </p>
        </SectionHead>
        <ul className="st-options">
          {strategyOptions.map((option, index) => (
            <li key={option.name}>
              <Reveal
                className={`st-option ${option.us ? "is-us" : ""}`}
                delay={index * 0.08}
              >
                <h3>{option.name}</h3>
                <dl>
                  <dt>Time to a working plan</dt>
                  <dd>{option.time}</dd>
                  <dt>Who builds it</dt>
                  <dd>{option.who}</dd>
                  <dt>Commitment</dt>
                  <dd>{option.commitment}</dd>
                </dl>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Proof ---------- */

export function StrategyProof() {
  return (
    <CaseStudy
      title="Plans that turned"
      highlight="into pipeline."
      kind="Software · Enterprise"
      tags={["Paid ads", "CRO", "Automation"]}
      tagsOnTop
      stageClass="st-stage"
      stage={
        <Image
          src="/images/strategy/dashboard.webp"
          alt="Reporting dashboard with revenue, transactions and customer charts"
          width={1680}
          height={935}
          sizes="(max-width: 1000px) 85vw, 560px"
        />
      }
      value="$1.8M"
      result="qualified pipeline"
      text="A predictable demo pipeline built on LinkedIn and search, with one dashboard the board actually reads."
      role="Who runs your audit"
      note="Reviews every strategy engagement."
    />
  );
}
