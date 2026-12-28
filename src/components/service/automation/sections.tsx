import Image from "next/image";
import { Reveal } from "@/components/landing/reveal";
import { getCopy } from "@/lib/cms";
import { automationModels, type NodeColor } from "@/lib/automation-page";
import { CaseStudy } from "../case-study";
import type { Price } from "@/lib/service-pages";
import { SectionHead } from "../section-head";
import { Steps } from "../steps";
import { LifecycleMap } from "./lifecycle-map";
import "./automation.css";

/* ---------- What we build ---------- */

function NodeList({ nodes }: { nodes: { name: string; color: NodeColor }[] }) {
  return (
    <ul>
      {nodes.map((node, index) => (
        <li key={index}>
          <i className={`au-dot is-${node.color}`} aria-hidden="true" />
          {node.name}
        </li>
      ))}
    </ul>
  );
}

export async function AutomationSystem() {
  const copy = (await getCopy("automation")).system;
  return (
    <section className="sp-section">
      <div className="vd-container">
        <SectionHead {...copy} sideWidth={440} />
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
              <h3 className="sp-label">{copy.inTitle}</h3>
              <NodeList nodes={copy.inputs} />
            </div>
            <div className="au-crm">
              <h3 className="sp-label">{copy.crmTitle}</h3>
              <div>
                <p>{copy.crmName}</p>
                <p>{copy.crmText}</p>
                <ul>
                  {copy.crmPoints.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="au-out">
              <h3 className="sp-label">{copy.outTitle}</h3>
              <NodeList nodes={copy.outputs} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Lifecycle map ---------- */

export async function AutomationMap() {
  const copy = (await getCopy("automation")).map;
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
          <SectionHead {...copy} sideWidth={390} />
          <LifecycleMap copy={copy} />
          <p className="sp-label">{copy.note}</p>
        </div>
      </div>
    </section>
  );
}

/* ---------- How it starts ---------- */

export async function AutomationStart() {
  const copy = (await getCopy("automation")).start;
  return (
    <section className="sp-section is-tall">
      <div className="vd-container">
        <SectionHead {...copy} sideWidth={400} />
        <Steps {...copy} />
      </div>
    </section>
  );
}

/* ---------- Migration ---------- */

export async function AutomationMigration() {
  const copy = (await getCopy("automation")).migration;
  return (
    <section className="sp-section">
      <div className="vd-container">
        <SectionHead {...copy} sideWidth={440} />
        <Reveal className="au-switch">
          <div className="au-switch-chart">
            <p className="au-overlap">
              <span>{copy.overlap}</span>
            </p>
            <div className="au-system-row">
              <p>{copy.oldSystem}</p>
              <i aria-hidden="true" />
              <p className="au-switch-off">
                <Image
                  src="/images/automation/check.svg"
                  alt=""
                  width={14}
                  height={14}
                  unoptimized
                />
                {copy.oldOff}
              </p>
            </div>
            <div className="au-system-row is-new">
              <p>{copy.newSystem}</p>
              <i aria-hidden="true" />
            </div>
          </div>
          <p>{copy.note}</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Ways to work ---------- */

/** The pictures belong to the models; their texts come from the dashboard. */
export async function AutomationModels({ prices }: { prices: Price[] }) {
  const [{ pricing }, shared] = await Promise.all([
    getCopy("automation"),
    getCopy("shared"),
  ]);
  const models = prices
    .slice(0, automationModels.length)
    .map((price, index) => ({ ...price, id: automationModels[index].id }));
  return (
    <ul className="au-models">
      {models.map((model, index) => (
        <li key={model.id} className={`is-${model.id}`}>
          {model.id === "migrate" && (
            <p className="sp-label au-models-label">{pricing.migrateLabel}</p>
          )}
          <Reveal className="au-model" delay={(index % 3) * 0.08}>
            {model.badge && (
              <span className="sp-price-badge">{model.badge}</span>
            )}
            <div className="au-model-top">
              <Image
                src={`/images/automation/${model.id}.webp`}
                alt=""
                width={64}
                height={64}
              />
              <p>
                <span className="sp-label">
                  {shared.prices.from} · {model.unit}
                </span>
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

export async function AutomationProof() {
  const copy = (await getCopy("automation")).proof;
  return (
    <CaseStudy
      {...copy}
      stageClass="sp-laptop-stage"
      stage={
        <Image
          src={copy.image}
          alt={copy.imageAlt}
          width={1400}
          height={901}
          sizes="(max-width: 1000px) 118vw, 777px"
        />
      }
    />
  );
}
