import Image from "next/image";
import { Reveal } from "./reveal";
import { getCopy, getSite } from "@/lib/cms";
import { decimalsOf } from "@/lib/decimals";
import { AnimatedCounter } from "./animated-counter";
import "./intro-sections.css";

export async function LogoStrip() {
  const [{ logos }, copy] = await Promise.all([getSite(), getCopy("shared")]);
  if (logos.length === 0) return null;
  return (
    <section className="ls" aria-label="Trusted by ambitious teams">
      <div className="vd-container">
        <Reveal>
          <p className="ls-label">{copy.logos.label}</p>
        </Reveal>
        <div className="ls-logos">
          {logos.map((logo, index) => (
            <Reveal key={logo.name} delay={index * 0.045} y={12}>
              <span className="ls-logo">
                <Image
                  src={logo.src}
                  alt={logo.name}
                  width={logo.width}
                  height={logo.height}
                  unoptimized={logo.src.endsWith(".svg")}
                />
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export async function Positioning() {
  const [{ positioning, stats }, copy] = await Promise.all([
    getSite(),
    getCopy("home"),
  ]);
  return (
    <section className="pos" id="why">
      <div className="vd-container">
        <Reveal>
          <p className="vd-eyebrow">{copy.why.label}</p>
        </Reveal>
        <Reveal delay={0.08} y={30}>
          <p className="pos-statement">
            <span className="pos-lead">{positioning.lead}</span>{" "}
            <span className="pos-rest">
              {positioning.rest}{" "}
              <span className="vd-grad">{positioning.highlight}</span>{" "}
              {positioning.tail}
            </span>
          </p>
        </Reveal>
        <Reveal delay={0.12} y={0}>
          <div className="pos-divider" />
        </Reveal>
        <div className="pos-stats">
          {stats.map((stat, index) => {
            return (
              <Reveal
                key={stat.caption}
                delay={0.08 + index * 0.08}
                className="pos-stat"
              >
                <div className="pos-stat-value">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    decimals={decimalsOf(stat.value)}
                  />
                </div>
                <div className="pos-stat-caption">{stat.caption}</div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
