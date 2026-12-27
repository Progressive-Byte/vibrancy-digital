"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

/** First step after setting up: fills the dashboard with the site's content. */
export function LoadContent({ isAdmin }: { isAdmin: boolean }) {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "busy" | "failed">("idle");

  async function load() {
    setState("busy");
    try {
      const response = await fetch("/api/load-content", { method: "POST" });
      if (!response.ok) throw new Error(String(response.status));
      router.refresh();
    } catch {
      setState("failed");
    }
  }

  return (
    <div className="vd-dash-note">
      <div>
        <b>One step left: bring in your website content</b>
        <p>
          {isAdmin
            ? "This copies the current texts, prices and images here, so you can edit them. The website looks the same until you change something."
            : "Ask an admin to sign in and load it. Until then, edits don’t show on the website."}
        </p>
        {state === "failed" && (
          <p role="alert">That didn’t work. Please try again.</p>
        )}
      </div>
      {isAdmin && (
        <button type="button" onClick={load} disabled={state === "busy"}>
          {state === "busy" ? "Loading… (up to a minute)" : "Load content"}
        </button>
      )}
    </div>
  );
}
