import type { ReactNode } from "react";
import { Reveal } from "@/components/landing/reveal";

export function SectionHead({
  label,
  title,
  highlight,
  side,
  sideWidth,
  center = false,
  children,
}: {
  label: string;
  title: string;
  highlight: string;
  /** Paragraph on the right. */
  side?: string;
  sideWidth?: number;
  center?: boolean;
  /** Anything else on the right. */
  children?: ReactNode;
}) {
  return (
    <Reveal className={`sp-head ${center ? "is-center" : ""}`}>
      <div>
        <p className="vd-eyebrow">{label}</p>
        <h2 className="vd-h2">
          {title}
          <br />
          <span className="vd-grad">{highlight}</span>
        </h2>
      </div>
      {side && (
        <p
          className="sp-side"
          style={sideWidth ? { maxWidth: sideWidth } : undefined}
        >
          {side}
        </p>
      )}
      {children}
    </Reveal>
  );
}
