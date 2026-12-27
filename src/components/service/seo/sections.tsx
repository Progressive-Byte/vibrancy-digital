import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal } from "@/components/landing/reveal";
import { getCopy } from "@/lib/cms";
import { CaseStudy } from "../case-study";
import { PainCards, PainLines } from "../pain-cards";
import { SectionHead } from "../section-head";
import "./seo.css";

/* ---------- The problem ---------- */

const painArt: { art: ReactNode }[] = [
  {
    art: (
      <>
        <PainLines src="/images/seo/traffic-flat.svg" />
        <span className="sp-pill is-bad" style={{ left: 118, top: 16 }}>
          Traffic ↑
        </span>
        <span className="sp-pill" style={{ left: 112, top: 112 }}>
          Sign-ups →
        </span>
      </>
    ),
  },
  {
    art: (
      <div className="sp-serp">
        <span className="sp-query">acme alternatives</span>
        <span>#1&ensp;Rival</span>
        <span>#2&ensp;Other Co.</span>
        <span>#3&ensp;Rival blog</span>
        <span className="sp-you">You — page 3</span>
      </div>
    ),
  },
  {
    art: (
      <div className="sp-serp">
        <div className="sp-overview">
          ✦ AI Overview
          <i style={{ width: 120 }} />
          <i style={{ width: 90 }} />
        </div>
        <i className="sp-result" style={{ top: 74 }} />
        <i className="sp-result" style={{ top: 94 }} />
        <span className="sp-pill is-bad" style={{ left: 104, top: 92 }}>
          Clicks ↓
        </span>
      </div>
    ),
  },
  {
    art: (
      <>
        <PainLines src="/images/seo/relaunch-drop.svg" />
        <span className="sp-pill is-plain" style={{ left: 82, top: 16 }}>
          Relaunch
        </span>
        <span className="sp-pill is-bad" style={{ left: 104, top: 130 }}>
          Rankings at risk
        </span>
      </>
    ),
  },
];

export async function SeoProblems() {
  const copy = (await getCopy("seo")).problems;
  return (
    <section className="sp-section is-tall">
      <div className="vd-container">
        <SectionHead {...copy} sideWidth={460} />
        <PainCards {...copy} art={painArt} />
      </div>
    </section>
  );
}

/* ---------- How we decide ---------- */

export async function SeoDecide() {
  const copy = (await getCopy("seo")).decide;
  return (
    <section className="seo-decide" id="prioritise">
      <div className="vd-container">
        <div className="seo-decide-panel">
          <Image
            className="seo-decide-glow"
            src="/images/seo/glow.svg"
            alt=""
            width={1000}
            height={700}
            unoptimized
          />
          <SectionHead {...copy} sideWidth={380} />

          <div className="seo-decide-grid">
            <Reveal className="seo-board">
              <div className="seo-board-head">
                <p className="sp-label">{copy.boardTitle}</p>
                <span>{copy.formula}</span>
              </div>
              <ol>
                {copy.items.map((item, index) => (
                  <li key={index} className={item.first ? "is-first" : ""}>
                    <span className="seo-rank" aria-hidden="true">
                      {index + 1}
                    </span>
                    <span className="seo-task">
                      {item.title}
                      {item.first && <em>{copy.firstTag}</em>}
                    </span>
                    <span className="seo-bar" aria-hidden="true">
                      <i style={{ width: `${item.score}%` }} />
                    </span>
                    <b>
                      <span className="sr-only">Score </span>
                      {item.score}
                    </b>
                  </li>
                ))}
              </ol>
              <p className="seo-skipped">
                <b>{copy.skippedLabel}</b> {copy.skipped}
              </p>
            </Reveal>

            <Reveal className="seo-ticket-col" delay={0.12}>
              <Image
                className="seo-link-arrow"
                src="/images/seo/link-arrow.svg"
                alt=""
                width={84}
                height={36}
                unoptimized
              />
              <div className="seo-ticket">
                <div className="seo-ticket-head">
                  <span>{copy.ticket.number}</span>
                  <span className="seo-status">{copy.ticket.status}</span>
                </div>
                <h3>{copy.ticket.title}</h3>
                <p className="seo-dev">{copy.ticket.builtBy}</p>
                <p className="seo-progress-label">{copy.ticket.progress}</p>
                <div className="seo-progress" aria-hidden="true">
                  <i />
                </div>
              </div>
              <p className="seo-ticket-note">{copy.ticketNote}</p>
            </Reveal>
          </div>
          <p className="sp-label seo-worked">{copy.note}</p>
        </div>
      </div>
    </section>
  );
}

/* ---------- What’s included ---------- */

export async function SeoIncluded() {
  const copy = (await getCopy("seo")).included;
  return (
    <section className="sp-section">
      <div className="vd-container">
        <SectionHead {...copy} sideWidth={440} />
        <div className="seo-roof">
          <p className="seo-roof-label">{copy.roof}</p>
          <ol>
            {copy.items.map((layer, index) => (
              <li key={layer.num}>
                <Reveal className="seo-layer" delay={index * 0.06}>
                  <Image
                    src={layer.image}
                    alt=""
                    width={552}
                    height={400}
                    sizes="(max-width: 640px) 90vw, (max-width: 1100px) 45vw, 276px"
                  />
                  <div>
                    <span aria-hidden="true">{layer.num}</span>
                    <h3>{layer.title}</h3>
                    <p>{layer.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------- Reporting ---------- */

export async function SeoReport() {
  const copy = (await getCopy("seo")).report;
  const { months, unit } = copy;
  const last = months.at(-1);
  const maxDemos = Math.max(1, ...months.map((month) => month.demos));
  return (
    <section className="sp-section">
      <div className="vd-container">
        <SectionHead {...copy} sideWidth={440} />
        <Reveal className="seo-report">
          <div className="seo-report-head">
            <p className="sp-label">{copy.reportTitle}</p>
            <span>{copy.reportTag}</span>
          </div>
          <div className="seo-report-main">
            <h3>
              {copy.sentenceStart}{" "}
              <span className="vd-grad">{copy.sentenceHighlight}</span>{" "}
              {copy.sentenceEnd}
            </h3>
            <div
              className="seo-bars"
              role="img"
              aria-label={`Bar chart, by month: ${months.map((month) => month.demos).join(", ")} ${unit}. Latest: ${last?.label}.`}
            >
              {months.map((month, index) => (
                <div key={index}>
                  {/* 26px is the month label under each bar. */}
                  <i
                    style={{
                      height: `calc((100% - 26px) * ${(month.demos / maxDemos).toFixed(3)})`,
                    }}
                  >
                    {index === months.length - 1 && (
                      <span>
                        {month.demos} {unit}
                      </span>
                    )}
                  </i>
                  <small>{month.label}</small>
                </div>
              ))}
            </div>
          </div>
          <div className="seo-report-side">
            <dl>
              {copy.stats.map((stat, index) => (
                <div key={index}>
                  <dt>{stat.label}</dt>
                  <dd>
                    {stat.value}{" "}
                    <span className={stat.up ? "is-up" : ""}>{stat.delta}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <div className="seo-next">
              <p className="sp-label">{copy.nextLabel}</p>
              <p>{copy.next}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- How it starts ---------- */

export async function SeoTimeline() {
  const copy = (await getCopy("seo")).timeline;
  return (
    <section className="sp-section is-tall">
      <div className="vd-container">
        <SectionHead {...copy} sideWidth={400} />
        <Reveal className="seo-timeline">
          <div className="seo-timeline-head">
            <p className="sp-label">{copy.chartTitle}</p>
            <p>{copy.chartNote}</p>
          </div>
          <div className="seo-curve">
            <div className="seo-curve-band" />
            <Image
              src="/images/seo/pipeline-curve.svg"
              alt="Curve: pipeline from search stays low for three months, then climbs steadily."
              width={1107}
              height={180}
              unoptimized
            />
            <i className="seo-curve-now" />
            <span className="sp-dark-tag">{copy.marker}</span>
          </div>
          <ol className="seo-stops">
            {copy.items.map((stop, index) => (
              <li key={index}>
                <p>{stop.when}</p>
                <h3>{stop.title}</h3>
                <p>{stop.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
        <p className="seo-honest">
          <b>{copy.noteLabel}</b> {copy.note}
        </p>
      </div>
    </section>
  );
}

/* ---------- Proof ---------- */

export async function SeoProof() {
  const copy = (await getCopy("seo")).proof;
  return (
    <CaseStudy
      {...copy}
      stageClass="sp-laptop-stage"
      stage={
        <Image
          src={copy.image}
          alt={copy.imageAlt}
          width={1554}
          height={1000}
          sizes="(max-width: 1000px) 100vw, 777px"
        />
      }
    />
  );
}
