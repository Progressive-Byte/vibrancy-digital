"use client";

import { useEffect, useState } from "react";
import { MoonIcon, SunIcon } from "@/components/landing/icons";

type Theme = "light" | "dark";

function readTheme(): Theme {
  if (typeof document === "undefined") return "light";
  return document.documentElement.getAttribute("data-vd") === "dark"
    ? "dark"
    : "light";
}

export function ThemeToggle({ className }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const id = requestAnimationFrame(() => setTheme(readTheme()));
    return () => cancelAnimationFrame(id);
  }, []);

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const apply = () => {
      root.setAttribute("data-vd", next);
      try {
        localStorage.setItem("vd-theme", next);
      } catch {
        /* storage may be unavailable */
      }
      setTheme(next);
    };

    if ("startViewTransition" in document && !reduce) {
      const button = document.activeElement as HTMLElement | null;
      const rect = button?.getBoundingClientRect();
      const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 80;
      const y = rect ? rect.top + rect.height / 2 : 40;
      root.classList.add("vd-vt");
      const transition = (
        document as Document & {
          startViewTransition: (cb: () => void) => {
            ready: Promise<void>;
            finished: Promise<void>;
          };
        }
      ).startViewTransition(apply);

      transition.ready
        .then(() => {
          const radius = Math.hypot(
            Math.max(x, window.innerWidth - x),
            Math.max(y, window.innerHeight - y),
          );
          root.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${radius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 750,
              easing: "cubic-bezier(.22,1,.36,1)",
              pseudoElement: "::view-transition-new(root)",
            },
          );
        })
        .catch(() => {});
      transition.finished.finally(() => root.classList.remove("vd-vt"));
    } else {
      apply();
    }
  }

  return (
    <button
      type="button"
      className={className}
      data-mode={theme}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={theme === "dark"}
      onClick={toggle}
    >
      <span className="toggle-sun">
        <SunIcon />
      </span>
      <span className="toggle-moon">
        <MoonIcon />
      </span>
    </button>
  );
}
