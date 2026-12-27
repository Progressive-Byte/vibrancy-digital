import type { CSSProperties } from "react";

export function Icon() {
  return <span className="vd-mark" aria-hidden="true" />;
}

export function Logo() {
  return (
    <span className="vd-logo">
      <Icon />
      Vibrancy Digital
    </span>
  );
}

/** An icon from admin.css. */
export function Glyph({ name }: { name: string }) {
  return (
    <span
      className="vd-i"
      aria-hidden="true"
      style={{ "--i": `var(--vd-i-${name})` } as CSSProperties}
    />
  );
}
