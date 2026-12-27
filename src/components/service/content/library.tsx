"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ChevronRight } from "@/components/landing/icons";
import { contentPieces } from "@/lib/content-page";

/** Pick a piece on the left, read its brief on the right. */
export function ContentLibrary() {
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState(false);
  const brief = contentPieces[current];
  const fields = [
    { label: "Who it’s for", text: brief.audience },
    { label: "The angle", text: brief.angle },
    { label: "Your expert", text: brief.expert },
  ];

  return (
    <div className="co-library">
      <div className="co-pieces">
        <p className="sp-label">From the library</p>
        <ul>
          {contentPieces.map((piece, index) => (
            <li key={piece.title}>
              <button
                type="button"
                aria-pressed={index === current}
                aria-controls="content-brief"
                onClick={() => setCurrent(index)}
              >
                <Image src={piece.image} alt="" width={112} height={112} />
                <span>
                  <small>{piece.kind}</small>
                  {piece.title}
                </span>
                <ArrowRight width={18} height={18} />
              </button>
            </li>
          ))}
        </ul>
        <Link href="/#insights">
          Browse the full library <ArrowRight width={16} height={16} />
        </Link>
      </div>

      <div className="co-brief" id="content-brief" aria-live="polite">
        <div className="co-brief-top">
          <p className="sp-label">Content brief · {brief.number}</p>
          <span className="co-status">Approved by you</span>
        </div>
        <h3>{brief.title}</h3>
        <dl>
          {fields.map((field) => (
            <div key={field.label}>
              <dt>{field.label}</dt>
              <dd>{field.text}</dd>
            </div>
          ))}
        </dl>
        <button
          type="button"
          className="co-outline-row"
          aria-expanded={open}
          aria-controls="content-outline"
          onClick={() => setOpen(!open)}
        >
          <b>Outline</b>
          <span>
            {brief.outline.length} sections · {brief.words}
          </span>
          <ChevronRight width={16} height={16} />
        </button>
        <div className={`co-outline ${open ? "is-open" : ""}`} id="content-outline">
          <ol>
            {brief.outline.map((section) => (
              <li key={section}>{section}</li>
            ))}
          </ol>
        </div>
        <div className="co-brief-foot">
          <button
            type="button"
            aria-expanded={open}
            aria-controls="content-outline"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close the full brief" : "Open the full brief"}
            <ArrowRight width={16} height={16} />
          </button>
          <span>AI: research only</span>
        </div>
      </div>
    </div>
  );
}
