import Image from "next/image";
import { Reveal } from "@/components/landing/reveal";
import {
  automationInputs,
  automationModels,
  automationOutputs,
  automationSteps,
  type NodeColor,
} from "@/lib/automation-page";
import { CaseStudy } from "../case-study";
import { SectionHead } from "../section-head";
import { Steps } from "../steps";
import { LifecycleMap } from "./lifecycle-map";
import "./automation.css";

/* ---------- What we build ---------- */

function NodeList({ nodes }: { nodes: { name: string; color: NodeColor }[] }) {
  return (
    <ul>
      {nodes.map((node) => (
        <li key={node.name}>
          <i className={`au-dot is-${node.color}`} aria-hidden="true" />
          {node.name}
        </li>
      ))}
    </ul>
  );
}

export function AutomationSystem() {
  return (
    <section className="sp-section">
      <div className="vd-container">
        <SectionHead
          label="What we build"
          title="Data in."
          highlight="Revenue out."
        >
          <p className="sp-side" style={{ maxWidth: 440 }}>
            We clean up what flows into your CRM, score it, and wire the actions
            that turn users into paying customers — in the tools you already pay
            for.
          </p>
        </SectionHead>
        <Reveal className="au-system">
          <div>
            <Image
              className="au-system-lines sp-draw"
              src="/images/automation/system-lines.svg"
              alt=""
              width={1200}
              height={520}
              unoptimized
            />
            <div className="au-in">
              <h3 className="sp-label">Data in</h3>
              <NodeList nodes={automationInputs} />
            </div>
            <div className="au-crm">
              <h3 className="sp-label">Your CRM</h3>
              <div>
                <p>HubSpot&ensp;or&ensp;Customer.io</p>
                <p>One source of truth</p>
                <ul>
                  <li>Clean data model</li>
                  <li>Lead + product scoring</li>
                </ul>
              </div>
            </div>
            <div className="au-out">
              <h3 className="sp-label">Actions out</h3>
              <NodeList nodes={automationOutputs} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Lifecycle map ---------- */

export function AutomationMap() {
  return (
    <section className="sp-section" id="lifecycle-map">
      <div className="vd-container">
        <div className="sp-night au-map">
          <Image
            className="sp-night-glow"
            src="/images/automation/glow.svg"
            alt=""
            width={1000}
            height={700}
            unoptimized
          />
          <SectionHead
            label="The lifecycle map"
            title="Every stage gets"
            highlight="a goal and a number."
          >
            <p className="sp-side" style={{ maxWidth: 390 }}>
              One goal, one play and one KPI for each stage — mapped for
              sales-led and product-led teams.
            </p>
          </SectionHead>
          <LifecycleMap />
          <p className="sp-label">Sample map · Yours is built from your data</p>
        </div>
      </div>
    </section>
  );
}

/* ---------- How it starts ---------- */

export function AutomationStart() {
  return (
    <section className="sp-section is-tall">
      <div className="vd-container">
        <SectionHead
          label="How it starts"
          title="Live in six weeks,"
          highlight="better every month."
        >
          <p className="sp-side" style={{ maxWidth: 400 }}>
            No rip-and-replace. We start in your existing portal and ship the
            highest-value flows first.
          </p>
        </SectionHead>
        <Steps steps={automationSteps}>
          <b>Not included:</b> custom engineering inside your product. We write
          the spec for your developers.
        </Steps>
      </div>
    </section>
  );
}

/* ---------- Migration ---------- */

export function AutomationMigration() {
  return (
    <section className="sp-section">
      <div className="vd-container">
        <SectionHead
          label="Migration"
          title="Switch platforms"
          highlight="without losing data."
        >
          <p className="sp-side" style={{ maxWidth: 440 }}>
            Moving to HubSpot or Customer.io? Both systems run side by side
            until every number matches. Only then does the old one switch off.
          </p>
        </SectionHead>
        <Reveal className="au-switch">
          <div className="au-switch-chart">
            <p className="au-overlap">
              <span>Both run side by side</span>
            </p>
            <div className="au-system-row">
              <p>Old system</p>
              <i aria-hidden="true" />
              <p className="au-switch-off">
                <Image
                  src="/images/automation/check.svg"
                  alt=""
                  width={14}
                  height={14}
                  unoptimized
                />
                Numbers match → old one switches off
              </p>
            </div>
            <div className="au-system-row is-new">
              <p>New system</p>
              <i aria-hidden="true" />
            </div>
          </div>
          <p>You never lose a contact, an email or a report while you switch.</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Ways to work ---------- */

export function AutomationModels() {
  return (
    <ul className="au-models">
      {automationModels.map((model, index) => (
        <li key={model.id} className={`is-${model.id}`}>
          {model.id === "migrate" && (
            <p className="sp-label au-models-label">Switching platforms?</p>
          )}
          <Reveal className="au-model" delay={(index % 3) * 0.08}>
            {model.badge && <span className="sp-price-badge">{model.badge}</span>}
            <div className="au-model-top">
              <Image
                src={`/images/automation/${model.id}.webp`}
                alt=""
                width={64}
                height={64}
              />
              <p>
                <span className="sp-label">From · {model.unit}</span>
                {model.price}
              </p>
            </div>
            <h3>{model.title}</h3>
            <p>{model.text}</p>
            <ul>
              {model.chips.map((chip) => (
                <li key={chip}>{chip}</li>
              ))}
            </ul>
          </Reveal>
          {(model.id === "audit" || model.id === "build") && (
            <span className="au-next" aria-hidden="true">
              <Image
                src="/images/automation/arrow.svg"
                alt=""
                width={16}
                height={12}
                unoptimized
              />
            </span>
          )}
          {model.id === "migrate" && (
            <Image
              className="au-to-run"
              src="/images/automation/to-run.svg"
              alt=""
              width={250}
              height={205}
              unoptimized
            />
          )}
        </li>
      ))}
    </ul>
  );
}

/* ---------- Proof ---------- */

export function AutomationProof() {
  return (
    <CaseStudy
      title="Lifecycle that"
      highlight="moves revenue."
      kind="Subscription · Lifecycle"
      tags={["HubSpot", "Scoring", "Lifecycle"]}
      stageClass="sp-laptop-stage"
      stage={
        <Image
          src="/images/automation/laptop.webp"
          alt="Checkout page of an online shop shown on a laptop"
          width={1400}
          height={901}
          sizes="(max-width: 1000px) 118vw, 777px"
        />
      }
      value="−38%"
      result="cost to acquire a customer"
      text="Onboarding, failed-payment recovery and sales handoff flows, live 90 days and reported in revenue."
      role="Who reviews your system"
      note="Reviews every plan before it goes live."
    />
  );
}
