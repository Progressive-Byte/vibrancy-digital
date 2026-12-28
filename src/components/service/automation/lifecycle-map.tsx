"use client";

import { type CSSProperties, useState } from "react";
import type { Motion } from "@/lib/automation-page";
import type { Copies } from "@/lib/copy";
import { MotionToggle } from "./motion-toggle";

/** Five stages on a line. Point at, focus or tap one to see its goal and play. */
export function LifecycleMap({ copy }: { copy: Copies["automation"]["map"] }) {
  const [motion, setMotion] = useState<Motion>("product");
  const [open, setOpen] = useState(2);
  const stages = motion === "product" ? copy.productStages : copy.salesStages;
  return (
    <>
      <MotionToggle value={motion} onChange={setMotion} />
      <ol className="au-stages" style={{ "--open": open } as CSSProperties}>
        {stages.map((stage, index) => {
          const isOpen = index === open;
          return (
            <li
              key={index}
              className={isOpen ? "is-open" : index < open ? "is-past" : ""}
              style={{ "--i": index } as CSSProperties}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`au-stage-${index}`}
                onClick={() => setOpen(index)}
                onFocus={() => setOpen(index)}
                onPointerEnter={(event) => {
                  // In the stacked list a card opening on hover would push the
                  // other stages away from the pointer, so only click works there.
                  const isRow = window.matchMedia("(min-width: 961px)").matches;
                  if (isRow && event.pointerType === "mouse") setOpen(index);
                }}
              >
                <i aria-hidden="true">{`0${index + 1}`}</i>
                <b>{stage.name}</b>
                <span>
                  <em>{copy.kpiLabel}</em> {stage.kpi}
                </span>
              </button>
              <div
                className="au-stage-card"
                id={`au-stage-${index}`}
                hidden={!isOpen}
              >
                <p>{copy.goalLabel}</p>
                <h3>{stage.goal}</h3>
                <p>{copy.playLabel}</p>
                <p>{stage.play}</p>
              </div>
            </li>
          );
        })}
      </ol>
      <p className="au-map-hint">
        <span>{copy.hint}</span>
        <span>{copy.phoneHint}</span>
      </p>
    </>
  );
}
