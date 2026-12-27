import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowUpRight } from "@/components/landing/icons";
import { Reveal } from "@/components/landing/reveal";
import { getCopy } from "@/lib/cms";
import { planFunnel } from "@/lib/strategy-page";
import { CaseStudy } from "../case-study";
import { PainCards, PainLines } from "../pain-cards";
import { SectionHead } from "../section-head";
import { Steps } from "../steps";
import "./strategy.css";

/* ---------- The problem ---------- */

const painArt: { art: ReactNode }[] = [
  {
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

export async function StrategyProblems() {
  const copy = (await getCopy("strategy")).problems;
  return (
    <section className="sp-section is-tall">
      <div className="vd-container">
        <SectionHead {...copy} sideWidth={460} />
        <PainCards {...copy} art={painArt} />
      </div>
    </section>
  );
}

/* ---------- What you get ---------- */

export async function StrategyPlan() {
  const copy = (await getCopy("strategy")).plan;
  return (
    <section className="sp-section">
      <div className="vd-container">
        <SectionHead {...copy} sideWidth={440} />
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
            <h3>{copy.listTitle}</h3>
            <ul>
              {copy.items.map((item, index) => (
                <li key={index}>
                  <span>{item.page}</span>
                  <div>
                    <b>{item.title}</b> <span>{item.text}</span>
                  </div>
                </li>
              ))}
            </ul>
            <p>
              <span>{copy.delivered}</span>
              <span>{copy.keep}</span>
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

export async function StrategyMoves() {
  const copy = (await getCopy("strategy")).moves;
  return (
    <section className="st-moves" id="sample-plan">
      <div className="vd-container">
        <div className="st-moves-panel">
          <SectionHead {...copy} sideWidth={420} />
          <ol>
            {copy.items.map((move, index) => (
              <li key={index}>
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
                    <Meter label={copy.impactLabel} value={move.impact} />
                    <Meter label={copy.effortLabel} value={move.effort} />
                  </dl>
                </Reveal>
              </li>
            ))}
          </ol>
          <div className="st-moves-foot">
            <p className="sp-label">{copy.note}</p>
            <a className="vd-btn vd-btn-primary" href="#contact">
              {copy.button}
              <ArrowUpRight width={16} height={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- How it works ---------- */

export async function StrategySteps() {
  const copy = (await getCopy("strategy")).steps;
  return (
    <section className="sp-section is-tall">
      <div className="vd-container">
        <SectionHead {...copy} sideWidth={400} />
        <Steps {...copy} />
      </div>
    </section>
  );
}

/* ---------- Your options ---------- */

export async function StrategyOptions() {
  const copy = (await getCopy("strategy")).options;
  return (
    <section className="sp-section is-close">
      <div className="vd-container">
        <SectionHead {...copy} sideWidth={470} />
        <ul className="st-options">
          {copy.items.map((option, index) => (
            <li key={index}>
              <Reveal
                className={`st-option ${option.us ? "is-us" : ""}`}
                delay={index * 0.08}
              >
                <h3>{option.name}</h3>
                <dl>
                  <dt>{copy.timeLabel}</dt>
                  <dd>{option.time}</dd>
                  <dt>{copy.whoLabel}</dt>
                  <dd>{option.who}</dd>
                  <dt>{copy.commitmentLabel}</dt>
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

export async function StrategyProof() {
  const copy = (await getCopy("strategy")).proof;
  return (
    <CaseStudy
      {...copy}
      tagsOnTop
      stageClass="st-stage"
      stage={
        <Image
          src={copy.image}
          alt={copy.imageAlt}
          width={1680}
          height={935}
          sizes="(max-width: 1000px) 85vw, 560px"
        />
      }
    />
  );
}
