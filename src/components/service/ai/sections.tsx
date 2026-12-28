import Image from "next/image";
import Link from "next/link";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "@/components/landing/icons";
import { Reveal } from "@/components/landing/reveal";
import { getCopy } from "@/lib/cms";
import { Fit } from "../fit";
import { PainCards } from "../pain-cards";
import { SectionHead } from "../section-head";
import { Steps } from "../steps";
import "./ai.css";

/* ---------- The problem ---------- */

const painArt: { art: ReactNode }[] = [
  {
    art: (
      <div className="ai-missing">
        <p>AI answer</p>
        <ol>
          <li>Rival</li>
          <li>Other Co.</li>
          <li>Third Co.</li>
        </ol>
        <span>You — not mentioned</span>
      </div>
    ),
  },
  {
    art: (
      <div className="ai-rivals">
        <p>
          <i />
          Rival
        </p>
        <p>
          <i />
          You
        </p>
      </div>
    ),
  },
  {
    art: (
      <div className="ai-wrong">
        <p>
          AI says
          <s>$49 / month</s>
        </p>
        <p>
          Your real price
          <b>$29 / month</b>
        </p>
      </div>
    ),
  },
  {
    art: (
      <div className="ai-hours">
        <Image
          src="/images/ai/clock.svg"
          alt=""
          width={64}
          height={64}
          unoptimized
        />
        <div>
          {[30, 42, 26, 48, 36].map((height) => (
            <i key={height} style={{ height }} />
          ))}
        </div>
        <p>Hours of manual research</p>
      </div>
    ),
  },
];

export async function AiProblems() {
  const copy = (await getCopy("ai")).problems;
  return (
    <section className="sp-section is-tall">
      <div className="vd-container">
        <SectionHead {...copy} sideWidth={460} />
        <PainCards {...copy} art={painArt} />
      </div>
    </section>
  );
}

/* ---------- What GEO is ---------- */

export async function AiGeo() {
  const copy = (await getCopy("ai")).geo;
  return (
    <section className="sp-section is-close ai-geo">
      <div className="vd-container">
        <SectionHead {...copy}>
          <div className="sp-side ai-geo-side">
            <p>{copy.text}</p>
            <Link href="/services/seo">
              {copy.seoLink} <ArrowRight width={15} height={15} />
            </Link>
          </div>
        </SectionHead>
        <Fit
          href="#contact"
          yesTitle={copy.yesTitle}
          yes={copy.yes}
          noTitle={copy.noTitle}
          no={copy.no}
          line={copy.line}
          link={copy.link}
        />
      </div>
    </section>
  );
}

/* ---------- What we do ---------- */

const agentFlow = [
  { icon: "✦", label: "Agent drafts" },
  { icon: "✓", label: "You approve" },
  { icon: <ArrowUpRight />, label: "It ships" },
];

const offerArt: { art: ReactNode }[] = [
  {
    art: (
      <div className="ai-gauge">
        <Image
          src="/images/ai/gauge.svg"
          alt=""
          width={140}
          height={78}
          unoptimized
        />
        <p>
          31<span>/100</span>
        </p>
        <p className="ai-meter" style={{ "--score": "31%" } as CSSProperties}>
          You
          <i />
        </p>
        <p
          className="ai-meter is-rival"
          style={{ "--score": "58%" } as CSSProperties}
        >
          Rival
          <i />
        </p>
      </div>
    ),
  },
  {
    art: (
      <div className="ai-cited">
        <p className="ai-answer-label">
          <Image
            src="/images/ai/spark.svg"
            alt=""
            width={20}
            height={20}
            unoptimized
          />
          AI answer
        </p>
        <p>
          For offline field teams, <b>Acme</b> is a strong pick because it syncs
          when signal returns.
        </p>
        <span>[1] acme.com/field-teams</span>
      </div>
    ),
  },
  {
    art: (
      <div className="ai-agents">
        {agentFlow.map((step, index) => (
          <Fragment key={step.label}>
            {index > 0 && <ArrowRight />}
            <p>
              <i>{step.icon}</i>
              {step.label}
            </p>
          </Fragment>
        ))}
        <span>Nothing ships without a yes</span>
      </div>
    ),
  },
];

export async function AiOffers() {
  const copy = (await getCopy("ai")).offers;
  return (
    <section className="sp-section">
      <div className="vd-container">
        <SectionHead {...copy} sideWidth={440} />
        <ol className="ai-offers">
          {copy.items.map((offer, index) => (
            <li key={index}>
              <Reveal className="ai-offer" delay={index * 0.08}>
                <div className="ai-offer-art" aria-hidden="true">
                  {offerArt[index]?.art}
                </div>
                <div className="ai-offer-text">
                  <p className="sp-label">{offer.step}</p>
                  <h3>{offer.title}</h3>
                  <p>{offer.text}</p>
                </div>
              </Reveal>
              {index < copy.items.length - 1 && (
                <span className="ai-then" aria-hidden="true">
                  <ArrowRight width={17} height={17} />
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- Scorecard ---------- */

export async function AiScorecard() {
  const copy = (await getCopy("ai")).scorecard;
  return (
    <section className="sp-section" id="scorecard">
      <div className="vd-container">
        <div className="sp-night ai-scorecard">
          <Image
            className="sp-night-glow"
            src="/images/automation/glow.svg"
            alt=""
            width={1000}
            height={700}
            unoptimized
          />
          <SectionHead {...copy} sideWidth={380} />
          <div className="ai-score-grid">
            <Reveal className="ai-scores">
              <h3 className="sp-label">{copy.chartTitle}</h3>
              <p className="ai-gap">{copy.gap}</p>
              <ul>
                {copy.items.map((item, index) => (
                  <li
                    key={index}
                    style={{ "--score": item.score } as CSSProperties}
                  >
                    <b>{item.score}</b>
                    <i aria-hidden="true" />
                    {item.name}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal className="ai-method" delay={0.1}>
              <h3 className="sp-label">{copy.methodTitle}</h3>
              <p>{copy.method}</p>
              <div aria-hidden="true">
                {copy.weights.map((part, index) => (
                  <i
                    key={index}
                    style={{ flexGrow: part.weight, background: part.color }}
                  />
                ))}
              </div>
              <ul>
                {copy.weights.map((part, index) => (
                  <li
                    key={index}
                    style={{ "--dot": part.color } as CSSProperties}
                  >
                    <b>{part.weight}%</b>
                    {part.name}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <p className="sp-label">{copy.note}</p>
        </div>
      </div>
    </section>
  );
}

/* ---------- First 90 days ---------- */

export async function AiStart() {
  const copy = (await getCopy("ai")).start;
  return (
    <section className="sp-section is-tall">
      <div className="vd-container">
        <SectionHead {...copy} sideWidth={400} />
        <Steps {...copy} />
      </div>
    </section>
  );
}

/* ---------- Proof ---------- */

function Ring({ percent, strong }: { percent: number; strong?: boolean }) {
  const circle = { cx: 62, cy: 62, r: 50, strokeWidth: 12, stroke: "#fff" };
  return (
    <svg width={124} height={124} viewBox="0 0 124 124" fill="none">
      <circle {...circle} strokeOpacity={strong ? 0.2 : 0.14} />
      <circle
        {...circle}
        strokeOpacity={strong ? 1 : 0.6}
        strokeLinecap="round"
        pathLength={100}
        strokeDasharray={`${percent} 100`}
        transform="rotate(-90 62 62)"
      />
    </svg>
  );
}

export async function AiProof() {
  const [{ proof: copy }, { proof }] = await Promise.all([
    getCopy("ai"),
    getCopy("shared"),
  ]);
  return (
    <section className="sp-section is-tall">
      <div className="vd-container">
        <SectionHead
          label={proof.label}
          title={copy.title}
          highlight={copy.highlight}
        >
          <Link className="vd-btn sp-btn-white sp-btn-small" href="/#work">
            {proof.allButton} <ArrowRight width={16} height={16} />
          </Link>
        </SectionHead>
        <Reveal className="sp-case ai-case">
          <div className="sp-case-stage ai-case-stage">
            <p className="sp-label">{copy.kind}</p>
            <p className="ai-case-value">
              {copy.before}% <span className="sr-only">to</span>
              <ArrowRight /> {copy.after}%
            </p>
            <p>{copy.metric}</p>
            <div className="ai-rings" aria-hidden="true">
              <p>
                <Ring percent={copy.before} />
                <b>{copy.before}%</b>
                {copy.beforeLabel}
              </p>
              <Image
                src="/images/ai/arrow.svg"
                alt=""
                width={40}
                height={12}
                unoptimized
              />
              <p>
                <Ring percent={copy.after} strong />
                <b>{copy.after}%</b>
                {copy.afterLabel}
              </p>
            </div>
          </div>
          <div className="sp-case-text">
            <p className="sp-label">{copy.caseLabel}</p>
            <h3>{copy.result}</h3>
            <h4 className="sp-label">{copy.doneTitle}</h4>
            <ul>
              {copy.done.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Link href="/#work">
              {proof.readButton} <ArrowRight width={16} height={16} />
            </Link>
            <div className="sp-reviewer">
              <Image
                src={proof.reviewerPhoto}
                alt=""
                width={104}
                height={104}
              />
              <div>
                <p className="sp-label">{copy.role}</p>
                <b>{proof.reviewer}</b>
                <span>{copy.note}</span>
              </div>
              <Link href="/contact">
                {copy.bookButton} <ArrowRight width={15} height={15} />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
