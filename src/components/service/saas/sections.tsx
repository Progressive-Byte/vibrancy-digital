import type { ReactNode } from "react";
import Image from "next/image";
import type { CSSProperties } from "react";
import { Reveal } from "@/components/landing/reveal";
import { getCopy } from "@/lib/cms";
import { storeShots } from "@/lib/saas-page";
import { CaseStudy } from "../case-study";
import { CompareSlider } from "../compare-slider";
import { PainCards, PainLines } from "../pain-cards";
import { SectionHead } from "../section-head";
import { StepsNote } from "../steps";
import "./saas.css";

/* ---------- The problem ---------- */

const painArt: { art: ReactNode }[] = [
  {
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

export async function SaasProblems() {
  const copy = (await getCopy("saas")).problems;
  return (
    <section className="sp-section is-tall">
      <div className="vd-container">
        <SectionHead {...copy} sideWidth={460} />
        <PainCards {...copy} art={painArt} />
      </div>
    </section>
  );
}

/* ---------- The funnel ---------- */

export async function SaasFunnel() {
  const copy = (await getCopy("saas")).funnel;
  return (
    <section className="sp-section is-close">
      <div className="vd-container">
        <SectionHead {...copy} center />
        <Reveal className="sa-funnel">
          <div className="sa-funnel-top">
            <p className="sp-label">{copy.chartTitle}</p>
            <span>{copy.chartTag}</span>
          </div>
          <div className="sa-funnel-chart">
            <ol>
              {copy.items.map((stage, index) => (
                <li
                  key={index}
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
              {copy.leak}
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
            <p className="sp-label">{copy.firstLabel}</p>
            <p>{copy.first}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- What we do ---------- */

export async function SaasServices() {
  const copy = (await getCopy("saas")).services;
  return (
    <section className="sp-section">
      <div className="vd-container">
        <SectionHead {...copy} sideWidth={440} />
        <ul className="sa-services">
          {copy.items.map((item, index) => (
            <li key={index}>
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
                    {copy.movesLabel} <b>{item.moves}</b>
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

export async function SaasStoreListing() {
  const copy = (await getCopy("saas")).store;
  return (
    <section className="sp-section">
      <div className="vd-container">
        <SectionHead {...copy} sideWidth={440} />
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
          {copy.changes.map((change, index) => (
            <li key={index}>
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
          {copy.note}
          <span> {copy.hint}</span>
        </p>
      </div>
    </section>
  );
}

/* ---------- Proof ---------- */

export async function SaasProof() {
  const copy = (await getCopy("saas")).proof;
  return (
    <CaseStudy
      {...copy}
      tagsOnTop
      stageClass="sa-case-stage"
      stage={
        <Image
          src={copy.image}
          alt={copy.imageAlt}
          fill
          sizes="(max-width: 1000px) 100vw, 780px"
        />
      }
    />
  );
}

/* ---------- How we start ---------- */

export async function SaasStart() {
  const copy = (await getCopy("saas")).start;
  return (
    <section className="sp-section is-tall" id="how-we-start">
      <div className="vd-container">
        <SectionHead {...copy} sideWidth={400} />
        <Reveal className="sa-phases">
          <p className="sp-label">{copy.chartTitle}</p>
          <ol>
            {copy.items.map((phase, index) => (
              <li key={index}>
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
        <StepsNote {...copy} />
      </div>
    </section>
  );
}
