import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "@/components/landing/icons";
import { PartnerBadges } from "@/components/landing/partners";
import { Reveal } from "@/components/landing/reveal";
import { SectionHead } from "@/components/service/section-head";
import { getCopy, getSite } from "@/lib/cms";
import "./about.css";

export async function AboutStory() {
  const [{ team }, { story }] = await Promise.all([
    getSite(),
    getCopy("about"),
  ]);
  const founder = team.at(0);
  return (
    <section className="ab-story">
      <div className="vd-container ab-story-inner">
        <Reveal>
          <p className="vd-eyebrow">{story.label}</p>
          <h2 className="vd-h2">
            {story.title}
            <br />
            <span className="vd-grad">{story.highlight}</span>
          </h2>
          <p className="ab-story-text is-strong">{story.strong}</p>
          <p className="ab-story-text">{story.text}</p>
          {founder && (
            <div className="ab-founder">
              <Image src={founder.photo} alt="" width={88} height={88} />
              <p>
                <b>{founder.name}</b>
                {founder.role}
              </p>
            </div>
          )}
        </Reveal>

        <figure className="ab-reports">
          <div>
            <Reveal className="ab-report is-agency">
              <div>
                <h3>{story.agencyTitle}</h3>
                <p className="ab-report-note">{story.agencyNote}</p>
                <dl>
                  {story.agencyRows.map((row, index) => (
                    <div key={index}>
                      <dt>{row.label}</dt>
                      <dd>
                        {row.value} <span aria-hidden="true">↑</span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
            <Reveal className="ab-report is-ours" delay={0.15}>
              <div>
                <h3>{story.ourTitle}</h3>
                <dl>
                  {story.ourRows.map((row, index) => (
                    <div key={index}>
                      <dt>{row.label}</dt>
                      <dd>
                        {row.value} <span>{row.change}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="ab-report-note">{story.ourNote}</p>
              </div>
            </Reveal>
          </div>
          <figcaption>{story.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}

export async function AboutFacts() {
  const [{ aboutFacts }, { glance }] = await Promise.all([
    getSite(),
    getCopy("about"),
  ]);
  return (
    <section className="sp-section is-tall">
      <div className="vd-container">
        <SectionHead {...glance} sideWidth={470} />
        <dl className="ab-facts">
          {aboutFacts.map((fact, index) => (
            <Reveal key={index} className="ab-fact" delay={index * 0.06}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </Reveal>
          ))}
        </dl>
        <h3 className="ab-partners-label">{glance.partnersLabel}</h3>
        <PartnerBadges />
      </div>
    </section>
  );
}

function Ok() {
  return (
    <Image
      src="/images/about/ok.svg"
      alt=""
      width={14}
      height={14}
      unoptimized
    />
  );
}

function Lead({ children }: { children: ReactNode }) {
  return (
    <span className="ab-lead">
      <i aria-hidden="true">
        <Image
          src="/images/about/lead.svg"
          alt=""
          width={26}
          height={26}
          unoptimized
        />
        <Image
          src="/images/about/lead-glyph.svg"
          alt=""
          width={14}
          height={14}
          unoptimized
        />
      </i>
      {children}
    </span>
  );
}

const examples: { example: ReactNode }[] = [
  {
    example: (
      <>
        <s className="ab-vanity">
          <span>Impressions</span> <span>1.2M</span>
        </s>
        <p className="ab-demos">
          Demos booked <b>37</b> <span>+12%</span>
        </p>
      </>
    ),
  },
  {
    example: (
      <dl className="ab-leads">
        <div>
          <dt>Pitch</dt>
          <dd>
            <Lead>Senior lead</Lead>
          </dd>
        </div>
        <div>
          <dt>Your account</dt>
          <dd>
            <Lead>
              Same lead <Ok />
            </Lead>
          </dd>
        </div>
      </dl>
    ),
  },
  {
    example: (
      <p className="ab-maths">
        <span>Impact 8</span> <span>× Confidence 7</span>{" "}
        <span>÷ Effort 3</span>{" "}
        <em>
          = <b>Score 18.7</b>
        </em>
      </p>
    ),
  },
  {
    example: (
      <>
        <ol className="ab-ship">
          {["Plan", "Design", "Ship"].map((step) => (
            <li key={step}>
              <Ok />
              {step}
            </li>
          ))}
        </ol>
        <p className="ab-inhouse">All in-house · no hand-off</p>
      </>
    ),
  },
];

export async function AboutRules() {
  const copy = (await getCopy("about")).rules;
  return (
    <section className="sp-section">
      <div className="vd-container">
        <SectionHead {...copy} sideWidth={470} />
        <ul className="ab-rules">
          {copy.items.map((rule, index) => (
            <li key={index}>
              <Reveal className="ab-rule" delay={index * 0.08}>
                <Image src={rule.image} alt="" width={64} height={64} />
                <h3>{rule.title}</h3>
                <p className="ab-rule-text">{rule.text}</p>
                <div className="ab-practice">
                  <h4>{copy.practice}</h4>
                  {examples[index]?.example}
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export async function Careers() {
  const copy = (await getCopy("about")).careers;
  return (
    <section className="ab-careers" id="careers">
      <div className="vd-container">
        <Reveal className="ab-careers-card">
          <Image
            className="ab-careers-glow"
            src="/images/about/glow.svg"
            alt=""
            width={700}
            height={700}
            unoptimized
          />
          <div>
            <p className="vd-eyebrow">{copy.label}</p>
            <h2>{copy.title}</h2>
            <p>{copy.text}</p>
          </div>
          <Link href="/contact">
            {copy.button}
            <ArrowRight width={16} height={16} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
