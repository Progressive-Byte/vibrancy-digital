import type { ReactNode } from "react";
import { Reveal } from "@/components/landing/reveal";
import "./timeline.css";

type TimelineStep = { when: string; title: string; text: string };

export type TimelineArt = {
  /** Decorative picture above the line. */
  art: ReactNode;
  artClass?: string;
};

export function Timeline({
  steps,
  art,
}: {
  steps: TimelineStep[];
  art: TimelineArt[];
}) {
  return (
    <ol className="sp-timeline">
      {steps.map((step, index) => (
        <li key={index}>
          <Reveal delay={index * 0.08}>
            <div
              className={`sp-art ${art[index]?.artClass ?? ""}`}
              aria-hidden="true"
            >
              {art[index]?.art}
            </div>
          </Reveal>
          <div className="sp-timeline-text">
            <p>{step.when}</p>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
