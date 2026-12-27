import Image from "next/image";
import type { CSSProperties } from "react";
import { Reveal } from "@/components/landing/reveal";
import {
  saasFunnel,
  saasPhases,
  saasServices,
  storeChanges,
  storeShots,
} from "@/lib/saas-page";
import { CaseStudy } from "../case-study";
import { CompareSlider } from "../compare-slider";
import { type Pain, PainCards, PainLines } from "../pain-cards";
import { SectionHead } from "../section-head";
import "./saas.css";

/* ---------- The problem ---------- */

const pains: Pain[] = [
  {
    who: "Head of Growth · Subscription app",
    quote: "“Our cost per install doubled. Revenue didn’t.”",
    fix: "Apple Search Ads + creative testing",
    art: (
      <>
        <PainLines src="/images/strategy/spend-flat.svg" />
        <span className="sp-pill is-bad" style={{ left: 97, top: 16 }}>
          Cost per install ↑
        </span>
        <span className="sp-pill" style={{ left: 112, top: 112 }}>
          Revenue →
        </span>
      </>
    ),
  },
  {
    who: "Founder · Mobile app",
    quote: "“People see our store page. They don’t install.”",
    fix: "App store optimization",
    art: (
      <div className="sa-bars">
        <div>
          <i />
          Store views
        </div>
        <div>
          <i />
          Installs
        </div>
      </div>
    ),
  },
  {
    who: "VP Growth · B2B SaaS",
    quote: "“Trials are up. Paid conversions aren’t.”",
    fix: "Onboarding & trial-to-paid",
    art: (
      <>
        <PainLines src="/images/strategy/spend-flat.svg" />
        <span className="sp-pill is-bad" style={{ left: 118, top: 16 }}>
          Trials ↑
        </span>
        <span className="sp-pill" style={{ left: 112, top: 112 }}>
          Paid →
        </span>
      </>
    ),
  },
  {
    who: "CMO · SaaS & app",
    quote: "“Every agency reports installs. Nobody reports payback.”",
    fix: "One payback dashboard",
    art: (
      <div className="sa-report">
        <p className="sp-label">Agency report</p>
        <p>
          Installs <b>12,400</b>
        </p>
        <p>
          Impressions <b>1.8M</b>
        </p>
        <p>
          Payback <b className="is-bad">—</b>
        </p>
      </div>
    ),
  },
];

export function SaasProblems() {
  return (
    <section className="sp-section is-tall">
      <div className="vd-container">
        <SectionHead label="The problem" title="Sound" highlight="familiar?">
          <p className="sp-side" style={{ maxWidth: 460 }}>
            App and SaaS growth stalls between teams — paid, store and product
            run separately. We run them as one funnel.
          </p>
        </SectionHead>
        <PainCards pains={pains} fixLabel="We fix it with" />
      </div>
    </section>
  );
}

/* ---------- The funnel ---------- */

export function SaasFunnel() {
  return (
    <section className="sp-section is-close">
      <div className="vd-container">
        <SectionHead
          label="The funnel"
          title="Every stage,"
          highlight="one team."
          center
        >
          <p className="sp-side">
            Most app agencies stop at the install. We work every stage — and
            show you where the biggest leak is before we spend a dollar.
          </p>
        </SectionHead>
        <Reveal className="sa-funnel">
          <div className="sa-funnel-top">
            <p className="sp-label">Of every 1,000 store visitors</p>
            <span>Example funnel</span>
          </div>
          <div className="sa-funnel-chart">
            <ol>
              {saasFunnel.map((stage) => (
                <li
                  key={stage.name}
                  className={stage.leak ? "is-leak" : ""}
                  style={{ "--bar": `${stage.bar}%` } as CSSProperties}
                >
                  <b>{stage.count.toLocaleString("en-US")}</b>
                  <span>{stage.name}</span>
                </li>
              ))}
            </ol>
            <Image
              className="sa-funnel-shape sp-draw"
              src="/images/saas/funnel.svg"
              alt=""
              width={1105}
              height={250}
              unoptimized
            />
            <p className="sa-funnel-leak">
              Biggest leak · 68% drop
              <Image
                src="/images/saas/pointer.svg"
                alt=""
                width={10}
                height={50}
                unoptimized
              />
            </p>
          </div>
          <div className="sa-funnel-first">
            <p className="sp-label">What we do first</p>
            <p>
              Fix day-7 activation before buying more installs. Every install we
              buy is then worth more.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- What we do ---------- */

export function SaasServices() {
  return (
    <section className="sp-section">
      <div className="vd-container">
        <SectionHead
          label="What we do"
          title="Six services,"
          highlight="one funnel."
        >
          <p className="sp-side" style={{ maxWidth: 440 }}>
            Each run by a specialist, and all reported against one number: what
            it costs to win a paying user — and how fast you earn it back.
          </p>
        </SectionHead>
        <ul className="sa-services">
          {saasServices.map((item, index) => (
            <li key={item.title}>
              <Reveal className="sa-service" delay={(index % 3) * 0.08}>
                <div className="sa-service-cover">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 384px"
                  />
                </div>
                <div className="sa-service-text">
                  <p
                    className={`sa-stage ${item.stage === "Convert" ? "is-convert" : ""}`}
                  >
                    {item.stage}
                  </p>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <p className="sa-moves">
                    Moves <b>{item.moves}</b>
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Store listing ---------- */

function StorePage({ redesigned }: { redesigned?: boolean }) {
  return (
    <div className="sa-store" aria-hidden="true">
      <Image
        className="sa-store-icon"
        src="/images/saas/icon.webp"
        alt=""
        width={155}
        height={155}
        unoptimized
      />
      <div className="sa-store-name">
        <b>Lumen Wallet</b>
        <span>
          {redesigned ? "Earn, send and hold in one wallet" : "Finance"}
        </span>
        <i>GET</i>
      </div>
      {storeShots.map((shot) =>
        redesigned ? (
          <div
            key={shot.after}
            className="sa-shot"
            style={{ background: shot.background }}
          >
            <p>
              {shot.title[0]}
              <br />
              {shot.title[1]}
            </p>
            <Image
              src={shot.after}
              alt=""
              width={524}
              height={700}
              sizes="262px"
            />
          </div>
        ) : (
          <div key={shot.before} className="sa-shot is-raw">
            <Image
              src={shot.before}
              alt=""
              width={660}
              height={1000}
              sizes="330px"
            />
          </div>
        ),
      )}
    </div>
  );
}

export function SaasStoreListing() {
  return (
    <section className="sp-section">
      <div className="vd-container">
        <SectionHead
          label="Store listing"
          title="Same app."
          highlight="Better first impression."
        >
          <p className="sp-side" style={{ maxWidth: 440 }}>
            Most people decide in a few seconds of scrolling your store page. We
            rewrite and redesign it, then A/B test every change.
          </p>
        </SectionHead>
        <Reveal>
          <CompareSlider
            className="sa-compare"
            label="Compare the store page before and after the redesign"
            start={33.5}
            before={<StorePage />}
            after={<StorePage redesigned />}
          />
        </Reveal>
        <ul className="sa-changes">
          {storeChanges.map((change) => (
            <li key={change.title}>
              <h3>
                <Image
                  src="/images/saas/check.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                />
                {change.title}
              </h3>
              <p>{change.text}</p>
            </li>
          ))}
        </ul>
        <p className="sa-store-note">
          Illustration using a fintech client’s real app screens. The
          before-state is recreated for comparison.
          <span> Drag the handle to compare.</span>
        </p>
      </div>
    </section>
  );
}

/* ---------- Proof ---------- */

export function SaasProof() {
  return (
    <CaseStudy
      title="Unit economics,"
      highlight="not vanity metrics."
      kind="Fintech app · User acquisition"
      tags={["ASO", "Search ads", "Creative"]}
      tagsOnTop
      stageClass="sa-case-stage"
      stage={
        <Image
          src="/images/saas/case.webp"
          alt="A fintech app open on a phone, showing a portfolio with three trading pairs"
          fill
          sizes="(max-width: 1000px) 100vw, 780px"
        />
      }
      value="−52%"
      result="cost per install, first quarter"
      text="Store listing rewritten and tested, search ads bid to payback, and fresh creative every week."
      role="Who signs off your plan"
      note="Reviews every UA plan before spend."
    />
  );
}

/* ---------- How we start ---------- */

export function SaasStart() {
  return (
    <section className="sp-section is-tall" id="how-we-start">
      <div className="vd-container">
        <SectionHead
          label="How we start"
          title="Fix the leaks first,"
          highlight="then scale."
        >
          <p className="sp-side" style={{ maxWidth: 400 }}>
            No long contracts. If the numbers aren’t moving by month three, you
            can walk.
          </p>
        </SectionHead>
        <Reveal className="sa-phases">
          <p className="sp-label">Ad spend, by phase</p>
          <ol>
            {saasPhases.map((phase) => (
              <li key={phase.title}>
                <div className="sa-spend">
                  <span className={`sa-spend-tag ${phase.tone ?? ""}`}>
                    {phase.tag}
                  </span>
                  <i
                    className={phase.spend > 100 ? "is-high" : ""}
                    style={{ "--h": phase.spend } as CSSProperties}
                  />
                  {phase.leaking && (
                    <span className="sa-drops" aria-hidden="true">
                      {[0, 1, 2, 3].map((drop) => (
                        <Image
                          key={drop}
                          src="/images/saas/leak.svg"
                          alt=""
                          width={10}
                          height={14}
                          unoptimized
                        />
                      ))}
                    </span>
                  )}
                </div>
                <div className="sa-phase-text">
                  <p>{phase.when}</p>
                  <h3>{phase.title}</h3>
                  <p>{phase.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
        <p className="sp-steps-note">
          <b>Your time:</b> about 2 hours in week 1, then 30 minutes a week.
        </p>
      </div>
    </section>
  );
}
