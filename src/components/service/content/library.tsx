"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ChevronRight } from "@/components/landing/icons";
import type { Copies } from "@/lib/copy";

/** Pick a piece on the left, read its brief on the right. */
export function ContentLibrary({ copy }: { copy: Copies["content"]["work"] }) {
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState(false);
  const brief = copy.items[current];
  const fields = [
    { label: copy.audienceLabel, text: brief.audience },
    { label: copy.angleLabel, text: brief.angle },
    { label: copy.expertLabel, text: brief.expert },
  ];

  return (
    <div className="co-library">
      <div className="co-pieces">
        <p className="sp-label">{copy.listTitle}</p>
        <ul>
          {copy.items.map((piece, index) => (
            <li key={index}>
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
          {copy.listLink} <ArrowRight width={16} height={16} />
        </Link>
      </div>

      <div className="co-brief" id="content-brief" aria-live="polite">
        <div className="co-brief-top">
          <p className="sp-label">
            {copy.briefLabel} · {brief.number}
          </p>
          <span className="co-status">{copy.status}</span>
        </div>
        <h3>{brief.title}</h3>
        <dl>
          {fields.map((field, index) => (
            <div key={index}>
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
          <b>{copy.outlineLabel}</b>
          <span>
            {brief.outline.length} sections · {brief.words}
          </span>
          <ChevronRight width={16} height={16} />
        </button>
        <div
          className={`co-outline ${open ? "is-open" : ""}`}
          id="content-outline"
        >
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
            {open ? copy.closeButton : copy.openButton}
            <ArrowRight width={16} height={16} />
          </button>
          <span>{copy.briefNote}</span>
        </div>
      </div>
    </div>
  );
}
