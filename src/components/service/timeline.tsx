import type { ReactNode } from "react";
import { Reveal } from "@/components/landing/reveal";
import "./timeline.css";

export type TimelineStep = {
  when: string;
  title: string;
  text: string;
  /** Decorative picture above the line. */
  art: ReactNode;
  artClass?: string;
};

export function Timeline({ steps }: { steps: TimelineStep[] }) {
  return (
    <ol className="sp-timeline">
      {steps.map((step, index) => (
        <li key={step.title}>
          <Reveal delay={index * 0.08}>
            <div className={`sp-art ${step.artClass ?? ""}`} aria-hidden="true">
              {step.art}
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
