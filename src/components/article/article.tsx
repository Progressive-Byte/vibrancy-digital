import type { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";
import { RichText } from "@payloadcms/richtext-lexical/react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "@/components/landing/icons";
import { getCopy } from "@/lib/cms";
import "./article.css";

export function Article({
  back,
  label,
  title,
  lead,
  meta,
  cover,
  content,
  children,
}: {
  back: { href: string; label: string };
  label: string;
  title: string;
  lead?: string;
  /** Author line or result, under the title. */
  meta?: ReactNode;
  cover: string;
  content: SerializedEditorState;
  /** Call to action after the text. */
  children?: ReactNode;
}) {
  return (
    <article className="art">
      <div className="vd-container">
        <header className="art-head">
          <Link className="art-back" href={back.href}>
            <ArrowRight width={15} height={15} /> {back.label}
          </Link>
          <p className="vd-eyebrow">{label}</p>
          <h1>{title}</h1>
          {lead && <p className="art-lead">{lead}</p>}
          {meta && <div className="art-meta">{meta}</div>}
        </header>
        <div className="art-cover">
          <Image
            src={cover}
            alt=""
            fill
            loading="eager"
            sizes="(max-width: 1240px) 92vw, 1200px"
          />
        </div>
        <RichText className="art-body" data={content} />
        {children}
      </div>
    </article>
  );
}

export async function ArticleCta() {
  const { end } = await getCopy("lists");
  return (
    <aside className="art-cta">
      <h2>{end.title}</h2>
      <Link className="vd-btn vd-btn-primary" href="/contact">
        {end.button} <ArrowRight width={16} height={16} />
      </Link>
    </aside>
  );
}
