"use client";

import Image from "next/image";
import { type CSSProperties, type ReactNode, useState } from "react";

/** Two versions of the same picture with a handle to drag between them. */
export function CompareSlider({
  label,
  before,
  after,
  start = 50,
  className = "",
}: {
  /** Names the slider for screen readers. */
  label: string;
  before: ReactNode;
  after: ReactNode;
  /** Where the slider starts, in percent. Match --at in the page's CSS. */
  start?: number;
  className?: string;
}) {
  const [value, setValue] = useState<number>();
  const shown = value ?? start;
  return (
    <div
      className={`sp-compare ${className}`}
      style={
        value === undefined
          ? undefined
          : ({ "--at": value / 100 } as CSSProperties)
      }
    >
      <div className="sp-compare-side">
        {after}
        <span className="sp-compare-tag is-after">After</span>
      </div>
      <div className="sp-compare-side is-before">
        {before}
        <span className="sp-compare-tag">Before</span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        step={0.5}
        value={shown}
        aria-label={label}
        aria-valuetext={`${Math.round(shown)}% before, ${100 - Math.round(shown)}% after`}
        onChange={(event) => setValue(Number(event.target.value))}
      />
      <span className="sp-compare-handle" aria-hidden="true">
        <i>
          <Image
            src="/images/objects/compare-arrows.svg"
            alt=""
            width={26}
            height={14}
            unoptimized
          />
        </i>
      </span>
    </div>
  );
}
