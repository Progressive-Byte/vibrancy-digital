import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "@/components/landing/icons";
import "./service.css";

export function ServiceHero({
  name,
  eyebrow,
  title,
  highlight,
  lead,
  cta,
  ctaHref = "#contact",
  secondary,
  checks,
  caption,
  children,
}: {
  /** Service name for the breadcrumb, which is left out without it. */
  name?: string;
  eyebrow: string;
  title: string;
  highlight: string;
  lead: string;
  cta: string;
  /** Jumps to the audit form at the end of the page by default. */
  ctaHref?: string;
  secondary: { label: string; href: string };
  checks: string[];
  caption?: string;
  /** The visual on the right. */
  children: ReactNode;
}) {
  return (
    <section className="sp-hero">
      <div className="vd-container sp-hero-inner">
        <div className="sp-hero-left">
          {name && (
            <nav aria-label="Breadcrumb">
              <ol className="sp-crumbs">
                <li>
                  <Link href="/#services">Services</Link>
                </li>
                <li aria-current="page">{name}</li>
              </ol>
            </nav>
          )}
          <p className="sp-tag">
            <i aria-hidden="true" />
            {eyebrow}
          </p>
          <h1>
            {title} <span className="vd-grad">{highlight}</span>
          </h1>
          <p className="sp-lead">{lead}</p>
          <div className="sp-ctas">
            <Link className="vd-btn vd-btn-primary" href={ctaHref}>
              {cta}
              <ArrowUpRight width={16} height={16} />
            </Link>
            <a className="vd-btn sp-btn-white" href={secondary.href}>
              {secondary.label}
            </a>
          </div>
          <ul className="sp-checks">
            {checks.map((check) => (
              <li key={check}>
                <Image
                  src="/images/seo/check.svg"
                  alt=""
                  width={16}
                  height={16}
                  unoptimized
                />
                {check}
              </li>
            ))}
          </ul>
        </div>
        <figure className="sp-visual">
          {children}
          {caption && <figcaption>{caption}</figcaption>}
        </figure>
      </div>
    </section>
  );
}
