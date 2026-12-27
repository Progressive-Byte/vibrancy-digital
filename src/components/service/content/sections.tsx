import Image from "next/image";
import type { CSSProperties } from "react";
import { Reveal } from "@/components/landing/reveal";
import { contentCompare, contentTypes } from "@/lib/content-page";
import { BrowserFrame } from "../browser-frame";
import { CaseStudy } from "../case-study";
import { SectionHead } from "../section-head";
import { Timeline, type TimelineStep } from "../timeline";
import { ContentLibrary } from "./library";
import "./content.css";

/* ---------- Old way vs our way ---------- */

export function ContentCompare() {
  return (
    <section className="sp-section">
      <div className="vd-container">
        <SectionHead
          label="A different approach"
          title="Less volume."
          highlight="More sign-ups."
        >
          <p className="sp-side" style={{ maxWidth: 440 }}>
            Most teams weigh a writer, an agency or us. Here’s how they compare
            on what actually drives sign-ups.
          </p>
        </SectionHead>
        <Reveal>
          <table className="co-table" role="table">
            <thead role="rowgroup">
              <tr role="row">
                <td />
                <th role="columnheader" scope="col">
                  In-house writer
                </th>
                <th role="columnheader" scope="col">
                  Content agency
                </th>
                <th role="columnheader" scope="col">
                  Vibrancy Digital
                </th>
              </tr>
            </thead>
            <tbody role="rowgroup">
              {contentCompare.map((row) => (
                <tr key={row.label} role="row">
                  <th role="rowheader" scope="row">
                    {row.label}
                  </th>
                  <td role="cell" data-who="In-house writer">
                    {row.writer}
                  </td>
                  <td role="cell" data-who="Content agency">
                    {row.agency}
                  </td>
                  <td role="cell" data-who="Vibrancy Digital">
                    <span>
                      <Image
                        src="/images/content/tick.svg"
                        alt=""
                        width={18}
                        height={18}
                        unoptimized
                      />
                      {row.us}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- What we write ---------- */

export function ContentTypes() {
  return (
    <section className="sp-section">
      <div className="vd-container">
        <SectionHead
          label="What we write"
          title="Pages written for"
          highlight="buyers, not bots."
        >
          <p className="sp-side" style={{ maxWidth: 440 }}>
            Most agencies start with traffic-friendly guides. We start with the
            pages read right before someone signs up — then work back.
          </p>
        </SectionHead>
        <div className="co-stairs">
          <div className="co-start" aria-hidden="true">
            <span>★&ensp;We start here</span>
          </div>
          <ol>
            {contentTypes.map((type, index) => (
              <li key={type.title} className={type.first ? "is-first" : ""}>
                <Reveal className="co-type" delay={index * 0.08}>
                  <div
                    className="co-type-cover"
                    style={{ "--cover": `${type.cover}px` } as CSSProperties}
                  >
                    <Image
                      src={type.image}
                      alt=""
                      fill
                      sizes="(max-width: 1000px) 120px, 216px"
                    />
                  </div>
                  <div className="co-type-text">
                    <p className="co-stage">{type.stage}</p>
                    <h3>{type.title}</h3>
                    <p>{type.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
          <Image
            className="co-axis sp-draw"
            src="/images/content/axis.svg"
            alt=""
            width={1160}
            height={12}
            unoptimized
          />
          <p className="co-far">Further from a sign-up</p>
          <p className="co-near">Closer to a sign-up</p>
        </div>
      </div>
    </section>
  );
}

/* ---------- The work ---------- */

export function ContentWork() {
  return (
    <section className="co-work" id="the-work">
      <div className="vd-container">
        <div className="co-work-panel">
          <SectionHead
            label="The work"
            title="Read the work"
            highlight="before you hire us."
          >
            <p className="sp-side" style={{ maxWidth: 380 }}>
              Most content agencies show no writing at all. Here’s a slice of
              our library, and the brief every piece starts from.
            </p>
          </SectionHead>
          <ContentLibrary />
          <p className="sp-label">Example library</p>
        </div>
      </div>
    </section>
  );
}

/* ---------- How we write ---------- */

const WAVE = [
  8, 14, 22, 12, 26, 18, 30, 20, 12, 24, 16, 10, 20, 26, 14, 8, 18, 22, 12, 16,
];

const writingSteps: TimelineStep[] = [
  {
    when: "Days 1–3",
    title: "Interview",
    text: "30 minutes with your expert. We bring the questions.",
    artClass: "co-photo",
    art: (
      <>
        <Image
          src="/images/content/expert.webp"
          alt=""
          fill
          sizes="(max-width: 560px) 100vw, (max-width: 1100px) 50vw, 360px"
        />
        <span className="sp-chip is-dark">Recording · 18:24</span>
        <span className="co-wave">
          {WAVE.map((height, index) => (
            <i
              key={index}
              className={index > 12 ? "is-next" : ""}
              style={{ height }}
            />
          ))}
        </span>
      </>
    ),
  },
  {
    when: "Day 4",
    title: "Brief",
    text: "Intent, angle, outline and sources.",
    art: (
      <div className="co-sheet">
        <p className="sp-label">Brief #047</p>
        <span className="sp-chip is-good">Approved</span>
        <p>
          Intent <b>Compare vendors</b>
        </p>
        <p>
          Angle <b>Cost of switching mid-season</b>
        </p>
        <p>
          Expert <b>Head of Product, 30-min call</b>
        </p>
      </div>
    ),
  },
  {
    when: "Days 5–10",
    title: "Draft & edit",
    text: "Written by a specialist, edited by a second.",
    art: (
      <div className="co-sheet">
        <p className="sp-label">Draft 2 · edited</p>
        <p className="co-draft">
          Field teams lose <del>a full day</del> of work every time the signal
          drops. <ins>Acme syncs as soon as it comes back.</ins>
        </p>
        <span className="co-comment">Editor · lead with the cost</span>
      </div>
    ),
  },
  {
    when: "Days 11–14",
    title: "Publish",
    text: "Linked in, then refreshed every quarter.",
    artClass: "co-article",
    art: (
      <>
        <div className="co-article-cover">
          <Image
            src="/images/content/piece-comparison.webp"
            alt=""
            fill
            sizes="(max-width: 560px) 100vw, (max-width: 1100px) 50vw, 282px"
          />
        </div>
        <span className="sp-chip is-live">Live</span>
        <p className="co-article-title">
          Acme vs Rival: which fits a team that works offline?
        </p>
        <p className="co-article-meta">
          Head of Product · 6 min read · ↻ quarterly
        </p>
      </>
    ),
  },
];

export function ContentProcess() {
  return (
    <section className="sp-section is-tall">
      <div className="vd-container">
        <SectionHead
          label="How we write"
          title="One interview,"
          highlight="one great page."
        >
          <p className="sp-side" style={{ maxWidth: 400 }}>
            Two weeks from interview to live page. AI never writes your words.
          </p>
        </SectionHead>
        <Timeline steps={writingSteps} />
        <p className="sp-steps-note">
          <b>Your time:</b> one 30-minute interview per piece, and one review
          round.
        </p>
      </div>
    </section>
  );
}

/* ---------- Distribution ---------- */

const channels = [
  {
    title: "LinkedIn",
    text: "Founder and expert posts cut from every article.",
    chips: ["Founder posts", "Carousels"],
    image: "/images/content/linkedin.webp",
  },
  {
    title: "Newsletter",
    text: "A monthly send your buyers actually open.",
    chips: ["Your list", "Partner swaps"],
    image: "/images/content/newsletter.webp",
  },
  {
    title: "Communities",
    text: "Shared where your buyers already ask questions.",
    chips: ["Reddit", "Slack groups"],
    image: "/images/content/communities.webp",
  },
  {
    title: "AI answers",
    text: "Written so ChatGPT, Perplexity and Google AI can quote it.",
    chips: ["Clear answers", "Schema"],
    image: "/images/content/ai.webp",
  },
];

export function ContentDistribution() {
  return (
    <section className="sp-section">
      <div className="vd-container">
        <SectionHead
          label="Distribution"
          title="Written once."
          highlight="Seen everywhere."
        >
          <p className="sp-side" style={{ maxWidth: 470 }}>
            A page nobody sees signs nobody up. Every piece ships with a plan to
            put it in front of buyers.
          </p>
        </SectionHead>
        <ul className="co-channels">
          {channels.map((channel, index) => (
            <li key={channel.title}>
              <Reveal className="co-channel" delay={index * 0.08}>
                <Image src={channel.image} alt="" width={76} height={76} />
                <h3>{channel.title}</h3>
                <p>{channel.text}</p>
                <div>
                  {channel.chips.map((chip) => (
                    <span key={chip}>{chip}</span>
                  ))}
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Proof ---------- */

export function ContentProof() {
  return (
    <CaseStudy
      title="Measured in sign-ups,"
      highlight="not page views."
      kind="B2B SaaS · Content programme"
      tags={["Content", "SEO", "GEO"]}
      tagsOnTop
      stageClass="co-stage-case"
      stage={
        <BrowserFrame>
          <Image
            src="/images/content/case.webp"
            alt="Home page of a mortgage software client"
            width={1320}
            height={806}
            sizes="(max-width: 1000px) 82vw, 540px"
          />
        </BrowserFrame>
      }
      value="+212%"
      result="organic sign-ups"
      text="Expert-led comparison and use-case pages that took them from invisible to page one for buyer searches."
      role="Who reviews your content plan"
      note="Signs off every plan before writing."
    />
  );
}
