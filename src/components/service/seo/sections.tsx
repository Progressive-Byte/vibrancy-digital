import Image from "next/image";
import { Reveal } from "@/components/landing/reveal";
import {
  seoIncluded,
  seoPriorities,
  seoReportMonths,
  seoReportStats,
  seoTimeline,
} from "@/lib/seo-page";
import { CaseStudy } from "../case-study";
import { type Pain, PainCards, PainLines } from "../pain-cards";
import { SectionHead } from "../section-head";
import "./seo.css";

/* ---------- The problem ---------- */

const pains: Pain[] = [
  {
    who: "Head of Growth · B2B SaaS",
    quote: "“Traffic is up. Sign-ups are flat.”",
    fix: "Intent-led keyword map",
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
    who: "Founder · SaaS",
    quote: "“Competitors own every ‘alternatives’ search.”",
    fix: "Comparison & alternatives pages",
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
    who: "VP Marketing · Software",
    quote: "“AI Overviews are eating our clicks.”",
    fix: "AI visibility (GEO)",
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
    who: "CMO · SaaS",
    quote: "“We’re rebuilding our site next quarter.”",
    fix: "Migration plan, built in-house",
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

export function SeoProblems() {
  return (
    <section className="sp-section is-tall">
      <div className="vd-container">
        <SectionHead label="The problem" title="Sound" highlight="familiar?">
          <p className="sp-side" style={{ maxWidth: 460 }}>
            Most SEO problems aren’t ranking problems. They’re the wrong pages
            being ranked — or fixes that never ship.
          </p>
        </SectionHead>
        <PainCards pains={pains} fixLabel="We fix it with" />
      </div>
    </section>
  );
}

/* ---------- How we decide ---------- */

export function SeoDecide() {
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
          <SectionHead
            label="How we decide"
            title="Every page earns"
            highlight="its place."
          >
            <p className="sp-side" style={{ maxWidth: 380 }}>
              We score every page and fix by buyer intent, the gap to rivals and
              the effort to ship. The top of the list ships first.
            </p>
          </SectionHead>

          <div className="seo-decide-grid">
            <Reveal className="seo-board">
              <div className="seo-board-head">
                <p className="sp-label">This month’s top 3</p>
                <span>Score = intent × gap ÷ effort</span>
              </div>
              <ol>
                {seoPriorities.map((item, index) => (
                  <li key={item.title} className={item.first ? "is-first" : ""}>
                    <span className="seo-rank" aria-hidden="true">
                      {index + 1}
                    </span>
                    <span className="seo-task">
                      {item.title}
                      {item.first && <em>Ships first</em>}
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
                <b>Skipped</b> “What is project management?” — big traffic, low
                intent · 19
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
                  <span>SEO-112</span>
                  <span className="seo-status">In progress</span>
                </div>
                <h3>Add a comparison table and schema to /vs/rival</h3>
                <p className="seo-dev">Built by our devs · 2 days</p>
                <p className="seo-progress-label">2 of 3 tasks done</p>
                <div className="seo-progress" aria-hidden="true">
                  <i />
                </div>
              </div>
              <p className="seo-ticket-note">
                Our developers build it — so the plan doesn’t sit in a doc.
              </p>
            </Reveal>
          </div>
          <p className="sp-label seo-worked">Worked example</p>
        </div>
      </div>
    </section>
  );
}

/* ---------- What’s included ---------- */

export function SeoIncluded() {
  return (
    <section className="sp-section">
      <div className="vd-container">
        <SectionHead
          label="What’s included"
          title="Everything SEO,"
          highlight="under one roof."
        >
          <p className="sp-side" style={{ maxWidth: 440 }}>
            Four layers, one team. Each layer makes the one above it work — and
            our developers build the foundation themselves.
          </p>
        </SectionHead>
        <div className="seo-roof">
          <p className="seo-roof-label">
            One team · each layer makes the next one work
          </p>
          <ol>
            {seoIncluded.map((layer, index) => (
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

const maxDemos = Math.max(...seoReportMonths.map((month) => month.demos));

export function SeoReport() {
  return (
    <section className="sp-section">
      <div className="vd-container">
        <SectionHead
          label="Reporting"
          title="A report your"
          highlight="CFO can read."
        >
          <p className="sp-side" style={{ maxWidth: 440 }}>
            Every report opens with one sentence: what search brought in this
            month. Then three numbers, and what we’ll do next. No vanity charts.
          </p>
        </SectionHead>
        <Reveal className="seo-report">
          <div className="seo-report-head">
            <p className="sp-label">October report</p>
            <span>Sample report</span>
          </div>
          <div className="seo-report-main">
            <h3>
              Search brought in <span className="vd-grad">37 demos</span> this
              month — up 12%, and the most in a year.
            </h3>
            <div
              className="seo-bars"
              role="img"
              aria-label="Bar chart: monthly demos from search grow from 14 in November to 37 in October."
            >
              {seoReportMonths.map((month, index) => (
                <div key={index}>
                  {/* 26px is the month label under each bar. */}
                  <i
                    style={{
                      height: `calc((100% - 26px) * ${(month.demos / maxDemos).toFixed(3)})`,
                    }}
                  >
                    {index === seoReportMonths.length - 1 && (
                      <span>{month.demos} demos</span>
                    )}
                  </i>
                  <small>{month.label}</small>
                </div>
              ))}
            </div>
          </div>
          <div className="seo-report-side">
            <dl>
              {seoReportStats.map((stat) => (
                <div key={stat.label}>
                  <dt>{stat.label}</dt>
                  <dd>
                    {stat.value}{" "}
                    <span className={stat.up ? "is-up" : ""}>{stat.delta}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <div className="seo-next">
              <p className="sp-label">Next month</p>
              <p>Ship 12 integration pages and two new comparison pages.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- How it starts ---------- */

export function SeoTimeline() {
  return (
    <section className="sp-section is-tall">
      <div className="vd-container">
        <SectionHead
          label="How it starts"
          title="Honest timelines,"
          highlight="compounding results."
        >
          <p className="sp-side" style={{ maxWidth: 400 }}>
            SEO takes 3–6 months to show up in pipeline. Here’s what happens
            while it does.
          </p>
        </SectionHead>
        <Reveal className="seo-timeline">
          <div className="seo-timeline-head">
            <p className="sp-label">Organic pipeline over time</p>
            <p>Illustrative shape, not a forecast.</p>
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
            <span className="sp-dark-tag">Pipeline usually shows up here</span>
          </div>
          <ol className="seo-stops">
            {seoTimeline.map((stop) => (
              <li key={stop.when}>
                <p>{stop.when}</p>
                <h3>{stop.title}</h3>
                <p>{stop.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
        <p className="seo-honest">
          <b>No guarantees:</b> nobody can promise rankings. We promise the work
          and honest reports.
        </p>
      </div>
    </section>
  );
}

/* ---------- Proof ---------- */

export function SeoProof() {
  return (
    <CaseStudy
      title="Rankings that"
      highlight="turned into revenue."
      kind="E-commerce · Organic search"
      tags={["Technical SEO", "Content", "GEO"]}
      stageClass="sp-laptop-stage"
      stage={
        <Image
          src="/images/seo/laptop.webp"
          alt="Online shop homepage shown on a laptop"
          width={1554}
          height={1000}
          sizes="(max-width: 1000px) 100vw, 777px"
        />
      }
      value="300+"
      result="keywords moved to page one"
      text="Crawl fixes shipped by our developers, then category pages and buyer guides built around real searches."
      role="Who reviews your roadmap"
      note="Signs off every SEO roadmap."
    />
  );
}
