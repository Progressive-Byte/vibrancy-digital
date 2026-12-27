"use client";

import Image from "next/image";
import { useState } from "react";
import {
  automationWorkflows,
  type Motion,
  type NodeColor,
} from "@/lib/automation-page";
import { MotionToggle } from "./motion-toggle";

function FlowCard({
  className,
  color,
  kind,
  title,
}: {
  className: string;
  color?: NodeColor;
  kind: string;
  title: string;
}) {
  return (
    <div className={`au-card ${className}`}>
      <i className={`au-dot ${color ? `is-${color}` : ""}`} aria-hidden="true" />
      <p>
        <span>{kind}</span>
        {title}
      </p>
    </div>
  );
}

export function AutomationHeroVisual() {
  const [motion, setMotion] = useState<Motion>("product");
  const flow = automationWorkflows[motion];
  return (
    <div className="au-hero">
      <div>
        <Image
          className="au-hero-panel"
          src="/images/automation/panel.webp"
          alt=""
          width={1080}
          height={1200}
          sizes="(max-width: 1100px) 100vw, 540px"
          loading="eager"
        />
        <MotionToggle value={motion} onChange={setMotion} />
        <Image
          className="au-hero-lines"
          src="/images/automation/flow-lines.svg"
          alt=""
          width={520}
          height={275}
          unoptimized
          loading="eager"
        />
        <div className="au-flow" key={motion}>
          <FlowCard
            className="is-trigger"
            color="blue"
            kind="Trigger"
            title={flow.trigger}
          />
          <p className="au-wait">{flow.wait}</p>
          <FlowCard
            className="is-check"
            color="violet"
            kind="Check"
            title={flow.check}
          />
          <p className="au-answer is-yes">Yes</p>
          <FlowCard
            className="is-yes"
            color="green"
            kind={flow.yes.kind}
            title={flow.yes.title}
          />
          <p className="au-answer is-no">No</p>
          <FlowCard
            className="is-no"
            color="amber"
            kind={flow.no.kind}
            title={flow.no.title}
          />
          <FlowCard className="is-goal" kind="Goal" title={flow.goal} />
        </div>
      </div>
    </div>
  );
}
