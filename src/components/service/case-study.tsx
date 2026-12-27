import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "@/components/landing/icons";
import { Reveal } from "@/components/landing/reveal";
import { getCopy } from "@/lib/cms";
import { SectionHead } from "./section-head";

export async function CaseStudy({
  title,
  highlight,
  kind,
  tags,
  tagsOnTop = false,
  stage,
  stageClass,
  value,
  result,
  text,
  role,
  note,
}: {
  title: string;
  highlight: string;
  /** Type of client, e.g. "Software · Enterprise". */
  kind: string;
  tags: string[];
  /** Tags above the picture and the client type below, instead of one row. */
  tagsOnTop?: boolean;
  stage: ReactNode;
  stageClass: string;
  value: string;
  result: string;
  text: string;
  role: string;
  note: string;
}) {
  const { proof } = await getCopy("shared");
  return (
    <section className="sp-section is-tall">
      <div className="vd-container">
        <SectionHead label={proof.label} title={title} highlight={highlight}>
          <Link className="vd-btn sp-btn-white sp-btn-small" href="/#work">
            {proof.allButton} <ArrowRight width={16} height={16} />
          </Link>
        </SectionHead>
        <Reveal className="sp-case">
          <div className={`sp-case-stage ${stageClass}`}>
            {stage}
            <ul className={`sp-case-tags ${tagsOnTop ? "is-top" : ""}`}>
              {!tagsOnTop && <li className="is-kind">{kind}</li>}
              {tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            {tagsOnTop && <p className="sp-case-kind">{kind}</p>}
          </div>
          <div className="sp-case-text">
            <p className="sp-case-value vd-grad">{value}</p>
            <h3>{result}</h3>
            <p>{text}</p>
            <Link href="/#work">
              {proof.readButton} <ArrowRight width={16} height={16} />
            </Link>
            <div className="sp-reviewer">
              <Image
                src={proof.reviewerPhoto}
                alt=""
                width={104}
                height={104}
              />
              <div>
                <p className="sp-label">{role}</p>
                <b>{proof.reviewer}</b>
                <span>{note}</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
