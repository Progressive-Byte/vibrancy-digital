import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "@/components/landing/icons";
import { PartnerBadges } from "@/components/landing/partners";
import { Reveal } from "@/components/landing/reveal";
import { SectionHead } from "@/components/service/section-head";
import { aboutFacts, agencyReport, vibrancyReport } from "@/lib/about-page";
import { teamMembers } from "@/lib/content";
import "./about.css";

export function AboutStory() {
  const founder = teamMembers[0];
  return (
    <section className="ab-story">
      <div className="vd-container ab-story-inner">
        <Reveal>
          <p className="vd-eyebrow">Why we exist</p>
          <h2 className="vd-h2">
            Generalists market
            <br />
            <span className="vd-grad">bakeries and banks.</span>
          </h2>
          <p className="ab-story-text is-strong">
            Software teams kept getting monthly decks full of clicks — and still
            couldn’t say where their customers came from.
          </p>
          <p className="ab-story-text">
            So we built the opposite: one senior team, only for software,
            measured in pipeline.
          </p>
          <div className="ab-founder">
            <Image src={founder.photo} alt="" width={88} height={88} />
            <p>
              <b>{founder.name}</b>
              {founder.role}
            </p>
          </div>
        </Reveal>

        <figure className="ab-reports">
          <div>
            <Reveal className="ab-report is-agency">
              <div>
                <h3>Typical agency</h3>
                <p className="ab-report-note">Looks busy. Says nothing.</p>
                <dl>
                  {agencyReport.map((row) => (
                    <div key={row.label}>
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
                <h3>The Vibrancy report</h3>
                <dl>
                  {vibrancyReport.map((row) => (
                    <div key={row.label}>
                      <dt>{row.label}</dt>
                      <dd>
                        {row.value} <span>{row.change}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="ab-report-note">
                  What your board actually asks for.
                </p>
              </div>
            </Reveal>
          </div>
          <figcaption>Illustrative numbers.</figcaption>
        </figure>
      </div>
    </section>
  );
}

export function AboutFacts() {
  return (
    <section className="sp-section is-tall">
      <div className="vd-container">
        <SectionHead
          label="At a glance"
          title="A real team,"
          highlight="with a real track record."
        >
          <p className="sp-side" style={{ maxWidth: 470 }}>
            The short version: who we are, where we work, and who certifies us.
          </p>
        </SectionHead>
        <dl className="ab-facts">
          {aboutFacts.map((fact, index) => (
            <Reveal key={fact.label} className="ab-fact" delay={index * 0.06}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </Reveal>
          ))}
        </dl>
        <h3 className="ab-partners-label">Certified partners</h3>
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

const rules: { icon: string; title: string; text: string; example: ReactNode }[] =
  [
    {
      icon: "pipeline",
      title: "Pipeline, not vanity",
      text: "We report demos, trials and revenue. Clicks are a means.",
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
      icon: "senior",
      title: "Senior people do the work",
      text: "The person in the pitch runs your account.",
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
      icon: "method",
      title: "Show the method",
      text: "Every score comes with the maths, so you can check it.",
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
      icon: "build",
      title: "Build, don’t just advise",
      text: "Our designers and developers ship what we recommend.",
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

export function AboutRules() {
  return (
    <section className="sp-section">
      <div className="vd-container">
        <SectionHead
          label="How we work"
          title="Four rules we"
          highlight="don’t bend."
        >
          <p className="sp-side" style={{ maxWidth: 470 }}>
            They shape who we hire, what we report and what we say no to.
          </p>
        </SectionHead>
        <ul className="ab-rules">
          {rules.map((rule, index) => (
            <li key={rule.title}>
              <Reveal className="ab-rule" delay={index * 0.08}>
                <Image
                  src={`/images/about/${rule.icon}.webp`}
                  alt=""
                  width={64}
                  height={64}
                />
                <h3>{rule.title}</h3>
                <p className="ab-rule-text">{rule.text}</p>
                <div className="ab-practice">
                  <h4>In practice</h4>
                  {rule.example}
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Careers() {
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
            <p className="vd-eyebrow">Careers</p>
            <h2>Love software and marketing?</h2>
            <p>
              We’re always glad to meet senior marketers, writers, designers and
              developers.
            </p>
          </div>
          <Link href="/contact">
            See open roles
            <ArrowRight width={16} height={16} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
