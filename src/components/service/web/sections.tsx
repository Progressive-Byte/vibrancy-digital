import Image from "next/image";
import type { CSSProperties } from "react";
import { Reveal } from "@/components/landing/reveal";
import { getCopy } from "@/lib/cms";
import { BrowserFrame } from "../browser-frame";
import { CaseStudy } from "../case-study";
import { CompareSlider } from "../compare-slider";
import { SectionHead } from "../section-head";
import { StepsNote } from "../steps";
import { Timeline, type TimelineArt } from "../timeline";
import "./web.css";

/* ---------- What we build ---------- */

export async function WebBuild() {
  const copy = (await getCopy("web")).build;
  return (
    <section className="sp-section">
      <div className="vd-container">
        <SectionHead {...copy} sideWidth={450} />
        <div className="we-build">
          <Reveal className="we-map">
            <div>
              <BrowserFrame>
                <Image
                  src="/images/web/haven.webp"
                  alt="Home page of Haven, a mortgage platform, with five parts numbered"
                  width={1400}
                  height={1204}
                  sizes="(max-width: 1000px) 80vw, 600px"
                />
              </BrowserFrame>
              {copy.items.map((part, index) => (
                <span
                  key={index}
                  className="we-pin"
                  aria-hidden="true"
                  style={{ "--px": part.x, "--py": part.y } as CSSProperties}
                >
                  {index + 1}
                </span>
              ))}
            </div>
          </Reveal>
          <ol className="we-parts">
            {copy.items.map((part, index) => (
              <li key={index}>
                <h3>{part.title}</h3>
                <p>{part.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------- Before / after ---------- */

const oldMenu = [
  "Home",
  "About us",
  "Solutions",
  "Cards",
  "Rewards",
  "News",
  "Careers",
  "Contact us",
];

const oldFeatures = [
  {
    title: "Secure",
    text: "Bank-level security and fraud protection for every transaction your team makes.",
  },
  {
    title: "Flexible",
    text: "Spending limits, approvals and reports that adapt to companies of every size.",
  },
  {
    title: "Rewarding",
    text: "Earn cashback and points on eligible business purchases all year round.",
  },
];

/** A dated company site, recreated for the comparison. */
function OldSite() {
  return (
    <div className="we-old" aria-hidden="true">
      <div className="we-old-bar">
        <span>Call us&ensp;·&ensp;Mon–Fri, 9am–5pm</span>
        <span>Email&ensp;·&ensp;info@soll.com</span>
        <span>Login&emsp;|&emsp;Register&emsp;|&emsp;Support</span>
      </div>
      <div className="we-old-head">
        <i />
        <p>
          <b>Soll</b>
          Financial Services Inc.
        </p>
        <div>
          {oldMenu.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
      <div className="we-old-hero">
        <Image
          src="/images/web/stock.webp"
          alt=""
          fill
          sizes="(max-width: 700px) 160vw, 1200px"
        />
        <div>
          <p>
            Innovative Payment
            <br />
            Solutions For Your
            <br />
            Business
          </p>
          <p>
            Soll offers a wide range of financial products and
            <br />
            services designed to help companies of all sizes
            <br />
            manage their expenses and corporate cards.
          </p>
          <span>Learn more</span>
          <span>Contact us</span>
          <em>
            <i />
            <i />
            <i />
          </em>
        </div>
      </div>
      <div className="we-old-why">
        <p>Why Choose Soll?</p>
        <div>
          {oldFeatures.map((feature) => (
            <p key={feature.title}>
              <i />
              <b>{feature.title}</b>
              {feature.text}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

export async function WebCompare() {
  const copy = (await getCopy("web")).compare;
  return (
    <section className="sp-section" id="before-after">
      <div className="vd-container">
        <SectionHead {...copy} sideWidth={440} />
        <Reveal>
          <CompareSlider
            className="we-compare"
            label="Compare the website before and after the relaunch"
            before={<OldSite />}
            after={
              <Image
                className="we-new"
                src="/images/web/soll.webp"
                alt=""
                width={2400}
                height={1625}
                sizes="(max-width: 700px) 190vw, 1200px"
              />
            }
          />
        </Reveal>
        <div className="we-changes">
          <p className="we-result">
            <b>{copy.result}</b>
            {copy.resultLabel}
          </p>
          <ul>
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
        </div>
        <p className="we-note">{copy.note}</p>
      </div>
    </section>
  );
}

/* ---------- How we build ---------- */

const ART_SIZES = "(max-width: 560px) 100vw, (max-width: 1100px) 50vw, 360px";

const buildArt: TimelineArt[] = [
  {
    artClass: "we-art",
    art: (
      <>
        <Image src="/images/web/workshop.webp" alt="" fill sizes={ART_SIZES} />
        <span className="sp-chip we-chip">Workshop</span>
      </>
    ),
  },
  {
    artClass: "we-art",
    art: (
      <>
        <Image src="/images/web/sketch.webp" alt="" fill sizes={ART_SIZES} />
        <span className="sp-chip we-chip">Wireframes → Figma</span>
      </>
    ),
  },
  {
    artClass: "we-art is-staging",
    art: (
      <>
        <BrowserFrame>
          <Image
            src="/images/web/property.webp"
            alt=""
            width={1000}
            height={708}
            sizes={ART_SIZES}
          />
        </BrowserFrame>
        <span className="sp-chip we-chip is-night">Staging</span>
      </>
    ),
  },
  {
    artClass: "we-art is-live-site",
    art: (
      <>
        <Image src="/images/web/kimbo.webp" alt="" fill sizes={ART_SIZES} />
        <span className="sp-chip is-live">Live</span>
      </>
    ),
  },
];

export async function WebProcess() {
  const copy = (await getCopy("web")).process;
  return (
    <section className="sp-section is-tall">
      <div className="vd-container">
        <SectionHead {...copy} sideWidth={400} />
        <Timeline steps={copy.items} art={buildArt} />
        <StepsNote {...copy} />
      </div>
    </section>
  );
}

/* ---------- Migration ---------- */

export async function WebMigration() {
  const copy = (await getCopy("web")).migration;
  return (
    <section className="sp-section">
      <div className="vd-container">
        <SectionHead {...copy} sideWidth={440} />
        <Reveal className="we-migration">
          <div className="we-migration-top">
            <p className="sp-label">{copy.chartTitle}</p>
            <ul>
              <li>{copy.withUs}</li>
              <li>{copy.withOthers}</li>
            </ul>
          </div>
          <div className="we-chart">
            <Image
              className="sp-draw"
              src="/images/web/chart.svg"
              alt="Example chart: with us rankings stay level through launch day, while a rushed relaunch drops and only partly recovers."
              width={1092}
              height={220}
              unoptimized
            />
            <span className="sp-dark-tag">{copy.launch}</span>
          </div>
          <ol>
            {copy.items.map((step, index) => (
              <li key={index}>
                <p className={`sp-label ${step.current ? "is-now" : ""}`}>
                  {step.when}
                </p>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <p className="we-rule">
            <span className="sp-label is-now">{copy.ruleLabel}</span>
            {copy.rule}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Selected sites ---------- */

export async function WebSites() {
  const copy = (await getCopy("web")).sites;
  return (
    <section className="sp-section is-close">
      <div className="vd-container">
        <SectionHead {...copy} sideWidth={470} />
        <ul className="we-sites">
          {copy.items.map((site, index) => (
            <li key={index}>
              <Reveal delay={(index % 3) * 0.08}>
                <div className="we-site">
                  <Image
                    src={site.image}
                    alt={`Home page of ${site.name}`}
                    fill
                    sizes={
                      index < 2
                        ? "(max-width: 700px) 100vw, 588px"
                        : "(max-width: 700px) 100vw, 384px"
                    }
                  />
                </div>
                <h3>{site.name}</h3>
                <p>{site.kind}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Proof ---------- */

export async function WebProof() {
  const copy = (await getCopy("web")).proof;
  return (
    <CaseStudy
      {...copy}
      tagsOnTop
      stageClass="we-stage"
      stage={
        <Image
          src={copy.image}
          alt={copy.imageAlt}
          fill
          sizes="(max-width: 1000px) 100vw, 667px"
        />
      }
    />
  );
}
