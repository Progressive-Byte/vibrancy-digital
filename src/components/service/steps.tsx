import Image from "next/image";
import type { ReactNode } from "react";
import { Reveal } from "@/components/landing/reveal";

export type Step = { when: string; title: string; text: string; image: string };

export function Steps({
  steps,
  children,
}: {
  steps: Step[];
  /** Short note under the steps. */
  children?: ReactNode;
}) {
  return (
    <>
      <ol className="sp-steps">
        {steps.map((step, index) => (
          <li key={step.title}>
            <Reveal delay={index * 0.08}>
              <Image src={step.image} alt="" width={104} height={104} />
              <p className="sp-step-when">{step.when}</p>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
      {children && <p className="sp-steps-note">{children}</p>}
    </>
  );
}
