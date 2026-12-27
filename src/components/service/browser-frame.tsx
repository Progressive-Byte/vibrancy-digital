import type { ReactNode } from "react";

/** A website picture inside a small browser window. Set --bar for the bar height. */
export function BrowserFrame({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`sp-browser ${className}`}>
      <span aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      {children}
    </div>
  );
}
