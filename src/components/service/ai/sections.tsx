import Image from "next/image";
import Link from "next/link";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "@/components/landing/icons";
import { Reveal } from "@/components/landing/reveal";
import {
  aiScores,
  aiSteps,
  aiWeights,
  geoIs,
  geoIsnt,
} from "@/lib/ai-page";
import { Fit } from "../fit";
import { type Pain, PainCards } from "../pain-cards";
import { SectionHead } from "../section-head";
import { Steps } from "../steps";
import "./ai.css";

/* ---------- The problem ---------- */

const pains: Pain[] = [
  {
    who: "CMO · B2B SaaS",
    quote: "“Our CEO asked if we show up in ChatGPT. We don’t.”",
    fix: "AI visibility audit",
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
    who: "Head of Growth · SaaS",
    quote: "“AI recommends our rivals for our own category.”",
    fix: "Content built to be cited",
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
    who: "VP Marketing · Software",
    quote: "“ChatGPT gets our pricing and features wrong.”",
    fix: "Answer corrections",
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
    who: "COO · App",
    quote: "“Our team spends hours on research AI could do.”",
    fix: "AI agents with approvals",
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

export function AiProblems() {
  return (
    <section className="sp-section is-tall">
      <div className="vd-container">
        <SectionHead label="The problem" title="Sound" highlight="familiar?">
          <p className="sp-side" style={{ maxWidth: 460 }}>
            Buyers now ask AI for a shortlist before they visit your site. If
            you’re not on it, you’re not in the deal.
          </p>
        </SectionHead>
        <PainCards pains={pains} fixLabel="We fix it with" />
      </div>
    </section>
  );
}

/* ---------- What GEO is ---------- */

export function AiGeo() {
  return (
    <section className="sp-section is-close ai-geo">
      <div className="vd-container">
        <SectionHead
          label="No hype"
          title="Clear about what"
          highlight="GEO can do."
        >
          <div className="sp-side ai-geo-side">
            <p>
              GEO means getting AI tools like ChatGPT and Perplexity to name
              your product. It builds on SEO — it doesn’t replace it.
            </p>
            <Link href="/services/seo">
              How our SEO works <ArrowRight width={15} height={15} />
            </Link>
          </div>
        </SectionHead>
        <Fit yesTitle="GEO is…" yes={geoIs} noTitle="GEO isn’t…" no={geoIsnt}>
          Want to see where you stand?{" "}
          <a href="#contact">
            Run a free check <ArrowRight width={15} height={15} />
          </a>
        </Fit>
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

const offers: {
  step: string;
  title: string;
  text: string;
  art: ReactNode;
}[] = [
  {
    step: "Step 1 · Start here",
    title: "AI visibility audit",
    text: "See how often AI names you — and your rivals — across 50 buyer questions.",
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
    step: "Step 2",
    title: "Content built to be cited",
    text: "Clear answers and sources AI tools can quote, on your site and beyond.",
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
    step: "Step 3 · Optional",
    title: "AI agents & workflows",
    text: "Agents for research and busywork, with a person approving every step.",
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

export function AiOffers() {
  return (
    <section className="sp-section">
      <div className="vd-container">
        <SectionHead
          label="What we do"
          title="Three ways onto"
          highlight="the AI shortlist."
        >
          <p className="sp-side" style={{ maxWidth: 440 }}>
            Most teams start with the audit. Then we fix what AI says about you
            — and, if you want, put agents to work on the busywork.
          </p>
        </SectionHead>
        <ol className="ai-offers">
          {offers.map((offer, index) => (
            <li key={offer.title}>
              <Reveal className="ai-offer" delay={index * 0.08}>
                <div className="ai-offer-art" aria-hidden="true">
                  {offer.art}
                </div>
                <div className="ai-offer-text">
                  <p className="sp-label">{offer.step}</p>
                  <h3>{offer.title}</h3>
                  <p>{offer.text}</p>
                </div>
              </Reveal>
              {index < offers.length - 1 && (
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

export function AiScorecard() {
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
          <SectionHead
            label="The scorecard"
            title="A score with"
            highlight="the maths shown."
          >
            <p className="sp-side" style={{ maxWidth: 380 }}>
              Most AI visibility scores are made up. Ours shows every weight, so
              you can check the maths yourself.
            </p>
          </SectionHead>
          <div className="ai-score-grid">
            <Reveal className="ai-scores">
              <h3 className="sp-label">Visibility score · 50 buyer questions</h3>
              <p className="ai-gap">Rival is named almost 2× as often</p>
              <ul>
                {aiScores.map((item) => (
                  <li
                    key={item.name}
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
              <h3 className="sp-label">How the score works</h3>
              <p>Four things, weighted. Same method every month.</p>
              <div aria-hidden="true">
                {aiWeights.map((part) => (
                  <i
                    key={part.name}
                    style={{ flexGrow: part.weight, background: part.color }}
                  />
                ))}
              </div>
              <ul>
                {aiWeights.map((part) => (
                  <li
                    key={part.name}
                    style={{ "--dot": part.color } as CSSProperties}
                  >
                    <b>{part.weight}%</b>
                    {part.name}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <p className="sp-label">Sample scorecard</p>
        </div>
      </div>
    </section>
  );
}

/* ---------- First 90 days ---------- */

export function AiStart() {
  return (
    <section className="sp-section is-tall">
      <div className="vd-container">
        <SectionHead
          label="First 90 days"
          title="Honest about what"
          highlight="AI search can do."
        >
          <p className="sp-side" style={{ maxWidth: 400 }}>
            Answers change between sessions and tools, so we track trends over
            many questions — not one lucky screenshot.
          </p>
        </SectionHead>
        <Steps steps={aiSteps}>
          <b>No guarantees:</b> nobody controls what an AI says. We show the
          method and the trend.
        </Steps>
      </div>
    </section>
  );
}

/* ---------- Proof ---------- */

export function AiProof() {
  return (
    <section className="sp-section is-tall">
      <div className="vd-container">
        <SectionHead
          label="Proof"
          title="From missing"
          highlight="to mentioned."
        >
          <Link className="vd-btn sp-btn-white sp-btn-small" href="/#work">
            View all case studies <ArrowRight width={16} height={16} />
          </Link>
        </SectionHead>
        <Reveal className="sp-case ai-case">
          <div className="sp-case-stage ai-case-stage">
            <p className="sp-label">B2B SaaS · AI search</p>
            <p className="ai-case-value">
              8% <span className="sr-only">to</span>
              <ArrowRight /> 41%
            </p>
            <p>AI share of voice</p>
            <div className="ai-rings" aria-hidden="true">
              <p>
                <Image
                  src="/images/ai/ring1.svg"
                  alt=""
                  width={124}
                  height={124}
                  unoptimized
                />
                <b>8%</b>
                Day 1
              </p>
              <Image
                src="/images/ai/arrow.svg"
                alt=""
                width={40}
                height={12}
                unoptimized
              />
              <p>
                <Image
                  src="/images/ai/ring90.svg"
                  alt=""
                  width={124}
                  height={124}
                  unoptimized
                />
                <b>41%</b>
                Day 90
              </p>
            </div>
          </div>
          <div className="sp-case-text">
            <p className="sp-label">Case study</p>
            <h3>Share of AI answers naming the client, over 90 days.</h3>
            <h4 className="sp-label">What we did</h4>
            <ul>
              <li>GEO</li>
              <li>Content</li>
              <li>Digital PR</li>
            </ul>
            <Link href="/#work">
              Read the case study <ArrowRight width={16} height={16} />
            </Link>
            <div className="sp-reviewer">
              <Image
                src="/images/team/arif.webp"
                alt=""
                width={104}
                height={104}
              />
              <div>
                <p className="sp-label">Who reviews your scorecard</p>
                <b>Arif Rahman · Founder &amp; CEO</b>
                <span>Reviews every AI visibility report before it goes out.</span>
              </div>
              <Link href="/contact">
                Book 20 min <ArrowRight width={15} height={15} />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
