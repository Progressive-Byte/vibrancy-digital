import Image from "next/image";
import type { CSSProperties } from "react";
import { Reveal } from "@/components/landing/reveal";
import {
  webChanges,
  webMigration,
  webParts,
  webSites,
} from "@/lib/web-page";
import { BrowserFrame } from "../browser-frame";
import { CaseStudy } from "../case-study";
import { CompareSlider } from "../compare-slider";
import { SectionHead } from "../section-head";
import { Timeline, type TimelineStep } from "../timeline";
import "./web.css";

/* ---------- What we build ---------- */

export function WebBuild() {
  return (
    <section className="sp-section">
      <div className="vd-container">
        <SectionHead
          label="What we build"
          title="Every page,"
          highlight="built to convert."
        >
          <p className="sp-side" style={{ maxWidth: 450 }}>
            Strategy, copy, design and development under one roof — so your site
            launches as one thing, not five hand-offs.
          </p>
        </SectionHead>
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
              {webParts.map((part, index) => (
                <span
                  key={part.title}
                  className="we-pin"
                  aria-hidden="true"
                  style={
                    { "--px": part.x, "--py": part.y } as CSSProperties
                  }
                >
                  {index + 1}
                </span>
              ))}
            </div>
          </Reveal>
          <ol className="we-parts">
            {webParts.map((part) => (
              <li key={part.title}>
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

export function WebCompare() {
  return (
    <section className="sp-section" id="before-after">
      <div className="vd-container">
        <SectionHead
          label="Before / after"
          title="Same company."
          highlight="A site that sells."
        >
          <p className="sp-side" style={{ maxWidth: 440 }}>
            Drag the handle to compare. Same business, rebuilt around the
            product, the pages buyers check and one clear path to a demo.
          </p>
        </SectionHead>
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
            <b>+184%</b>
            demo requests after relaunch
          </p>
          <ul>
            {webChanges.map((change) => (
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
        </div>
        <p className="we-note">
          Illustration based on a fintech client relaunch. The before-state is
          recreated for comparison.
        </p>
      </div>
    </section>
  );
}

/* ---------- How we build ---------- */

const ART_SIZES =
  "(max-width: 560px) 100vw, (max-width: 1100px) 50vw, 360px";

const buildSteps: TimelineStep[] = [
  {
    when: "Weeks 1–2",
    title: "Discover",
    text: "Goals, audience, sitemap and content plan.",
    artClass: "we-art",
    art: (
      <>
        <Image src="/images/web/workshop.webp" alt="" fill sizes={ART_SIZES} />
        <span className="sp-chip we-chip">Workshop</span>
      </>
    ),
  },
  {
    when: "Weeks 3–5",
    title: "Design",
    text: "Homepage first, then every template.",
    artClass: "we-art",
    art: (
      <>
        <Image src="/images/web/sketch.webp" alt="" fill sizes={ART_SIZES} />
        <span className="sp-chip we-chip">Wireframes → Figma</span>
      </>
    ),
  },
  {
    when: "Weeks 6–9",
    title: "Build",
    text: "Reusable blocks in your CMS, tested everywhere.",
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
    when: "Week 10 →",
    title: "Launch",
    text: "Redirects, tracking and a launch-day check.",
    artClass: "we-art is-live-site",
    art: (
      <>
        <Image src="/images/web/kimbo.webp" alt="" fill sizes={ART_SIZES} />
        <span className="sp-chip is-live">Live</span>
      </>
    ),
  },
];

export function WebProcess() {
  return (
    <section className="sp-section is-tall">
      <div className="vd-container">
        <SectionHead
          label="How we build"
          title="Ten weeks,"
          highlight="start to launch."
        >
          <p className="sp-side" style={{ maxWidth: 400 }}>
            A typical marketing site takes 8–12 weeks. Here’s what happens, week
            by week.
          </p>
        </SectionHead>
        <Timeline steps={buildSteps} />
        <p className="sp-steps-note">
          <b>Included:</b> copy, design, build, CMS setup, tracking and
          migration.
        </p>
      </div>
    </section>
  );
}

/* ---------- Migration ---------- */

export function WebMigration() {
  return (
    <section className="sp-section">
      <div className="vd-container">
        <SectionHead
          label="Migration"
          title="Relaunch without"
          highlight="losing rankings."
        >
          <p className="sp-side" style={{ maxWidth: 440 }}>
            The biggest fear in any redesign. Here’s how we keep your rankings
            flat through launch day.
          </p>
        </SectionHead>
        <Reveal className="we-migration">
          <div className="we-migration-top">
            <p className="sp-label">Google rankings through a relaunch</p>
            <ul>
              <li>With us: rankings hold</li>
              <li>Typical rushed relaunch</li>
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
            <span className="sp-dark-tag">Launch day</span>
          </div>
          <ol>
            {webMigration.map((step) => (
              <li key={step.when}>
                <p className={`sp-label ${step.current ? "is-now" : ""}`}>
                  {step.when}
                </p>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <p className="we-rule">
            <span className="sp-label is-now">Our rule</span>
            Nothing goes live until you sign off the redirect map.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Selected sites ---------- */

export function WebSites() {
  return (
    <section className="sp-section is-close">
      <div className="vd-container">
        <SectionHead
          label="Selected sites"
          title="Real sites,"
          highlight="live today."
        >
          <p className="sp-side" style={{ maxWidth: 470 }}>
            A few of the sites we’ve designed and built — from fintech to food.
          </p>
        </SectionHead>
        <ul className="we-sites">
          {webSites.map((site, index) => (
            <li key={site.name}>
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

export function WebProof() {
  return (
    <CaseStudy
      title="Sites that"
      highlight="book more demos."
      kind="Fintech · Website relaunch"
      tags={["Web design", "CRO", "SEO"]}
      tagsOnTop
      stageClass="we-stage"
      stage={
        <Image
          src="/images/web/case.webp"
          alt="Home page of Soll, a corporate card company, after the relaunch"
          fill
          sizes="(max-width: 1000px) 100vw, 667px"
        />
      }
      value="+184%"
      result="demo requests after relaunch"
      text="Product-first story, pricing and comparison pages, and one short demo form on every page."
      role="Who signs off your site"
      note="Reviews every design before build."
    />
  );
}
