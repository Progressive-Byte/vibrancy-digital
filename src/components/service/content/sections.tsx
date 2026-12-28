import Image from "next/image";
import type { CSSProperties } from "react";
import { Reveal } from "@/components/landing/reveal";
import { getCopy } from "@/lib/cms";
import { BrowserFrame } from "../browser-frame";
import { CaseStudy } from "../case-study";
import { SectionHead } from "../section-head";
import { StepsNote } from "../steps";
import { Timeline, type TimelineArt } from "../timeline";
import { ContentLibrary } from "./library";
import "./content.css";

/* ---------- Old way vs our way ---------- */

export async function ContentCompare() {
  const copy = (await getCopy("content")).compare;
  return (
    <section className="sp-section">
      <div className="vd-container">
        <SectionHead {...copy} sideWidth={440} />
        <Reveal>
          <table className="co-table" role="table">
            <thead role="rowgroup">
              <tr role="row">
                <td />
                <th role="columnheader" scope="col">
                  {copy.writerName}
                </th>
                <th role="columnheader" scope="col">
                  {copy.agencyName}
                </th>
                <th role="columnheader" scope="col">
                  {copy.ourName}
                </th>
              </tr>
            </thead>
            <tbody role="rowgroup">
              {copy.rows.map((row, index) => (
                <tr key={index} role="row">
                  <th role="rowheader" scope="row">
                    {row.label}
                  </th>
                  <td role="cell" data-who={copy.writerName}>
                    {row.writer}
                  </td>
                  <td role="cell" data-who={copy.agencyName}>
                    {row.agency}
                  </td>
                  <td role="cell" data-who={copy.ourName}>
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

export async function ContentTypes() {
  const copy = (await getCopy("content")).types;
  return (
    <section className="sp-section">
      <div className="vd-container">
        <SectionHead {...copy} sideWidth={440} />
        <div className="co-stairs">
          <div className="co-start" aria-hidden="true">
            <span>★&ensp;{copy.startLabel}</span>
          </div>
          <ol>
            {copy.items.map((type, index) => (
              <li key={index} className={type.first ? "is-first" : ""}>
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
          <p className="co-far">{copy.far}</p>
          <p className="co-near">{copy.near}</p>
        </div>
      </div>
    </section>
  );
}

/* ---------- The work ---------- */

export async function ContentWork() {
  const copy = (await getCopy("content")).work;
  return (
    <section className="co-work" id="the-work">
      <div className="vd-container">
        <div className="co-work-panel">
          <SectionHead {...copy} sideWidth={380} />
          <ContentLibrary copy={copy} />
          <p className="sp-label">{copy.note}</p>
        </div>
      </div>
    </section>
  );
}

/* ---------- How we write ---------- */

const WAVE = [
  8, 14, 22, 12, 26, 18, 30, 20, 12, 24, 16, 10, 20, 26, 14, 8, 18, 22, 12, 16,
];

const writingArt: TimelineArt[] = [
  {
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

export async function ContentProcess() {
  const copy = (await getCopy("content")).process;
  return (
    <section className="sp-section is-tall">
      <div className="vd-container">
        <SectionHead {...copy} sideWidth={400} />
        <Timeline steps={copy.items} art={writingArt} />
        <StepsNote {...copy} />
      </div>
    </section>
  );
}

/* ---------- Distribution ---------- */

export async function ContentDistribution() {
  const copy = (await getCopy("content")).distribution;
  return (
    <section className="sp-section">
      <div className="vd-container">
        <SectionHead {...copy} sideWidth={470} />
        <ul className="co-channels">
          {copy.items.map((channel, index) => (
            <li key={index}>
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

export async function ContentProof() {
  const copy = (await getCopy("content")).proof;
  return (
    <CaseStudy
      {...copy}
      tagsOnTop
      stageClass="co-stage-case"
      stage={
        <BrowserFrame>
          <Image
            src={copy.image}
            alt={copy.imageAlt}
            width={1320}
            height={806}
            sizes="(max-width: 1000px) 82vw, 540px"
          />
        </BrowserFrame>
      }
    />
  );
}
