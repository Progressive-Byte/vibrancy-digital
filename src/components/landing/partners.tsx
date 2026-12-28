import { getCopy } from "@/lib/cms";
import Image from "next/image";
import { CheckIcon } from "./icons";
import { Reveal } from "./reveal";
import "./later-sections.css";

export async function PartnerBadges() {
  const { items, verified } = (await getCopy("home")).partners;
  return (
    <div className="pt-badges">
      {items.map((partner, index) => (
        <Reveal key={index} delay={index * 0.06} className="pt-badge-wrap">
          <div className="pt-badge">
            <div className="pt-plate">
              <Image
                src={partner.logo}
                width={partner.width}
                height={partner.height}
                alt=""
                unoptimized={partner.logo.endsWith(".svg")}
              />
            </div>
            <div className="pt-name">
              <b>{partner.name}</b>
              <span>{partner.role}</span>
            </div>
            <div className="pt-verified">
              <CheckIcon width={10} height={10} />
              {verified}
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export async function Partners() {
  const copy = (await getCopy("home")).partners;
  return (
    <section className="pt" id="partners">
      <div className="vd-container">
        <div className="pt-head">
          <Reveal>
            <p className="vd-eyebrow">{copy.label}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="vd-h2">
              {copy.title}
              <br />
              <span className="vd-grad">{copy.highlight}</span>
            </h2>
          </Reveal>
        </div>

        <div className="pt-grid">
          <PartnerBadges />

          <div className="pt-ratings">
            {copy.ratings.map((rating, index) => (
              <Reveal
                key={index}
                delay={0.1 + index * 0.08}
                className="pt-rating-wrap"
              >
                <article className="pt-rating">
                  <div className="pt-rating-top">
                    <div className="pt-rating-platform">
                      <span
                        className={`pt-rating-plate ${rating.wordmark ? "is-wide" : ""}`}
                      >
                        <Image
                          src={rating.logo}
                          width={rating.width}
                          height={rating.height}
                          alt={rating.wordmark ? rating.platform : ""}
                          unoptimized={rating.logo.endsWith(".svg")}
                        />
                      </span>
                      {!rating.wordmark && <span>{rating.platform}</span>}
                    </div>
                    <div className="pt-rating-avatars">
                      {rating.avatars.map((src) => (
                        <Image
                          key={src}
                          src={src}
                          alt=""
                          width={41}
                          height={41}
                          className="pt-rating-avatar"
                        />
                      ))}
                    </div>
                  </div>
                  <div className="pt-rating-divider" />
                  <div className="pt-rating-score">
                    <b>{rating.score}</b>
                    <div>
                      <span className="pt-stars">★★★★★</span>
                      <p>{rating.caption}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="pt-tech">
          <div className="pt-tech-label">
            <span aria-hidden="true" />
            <p>{copy.techLabel}</p>
            <span aria-hidden="true" />
          </div>
          <div className="pt-tech-logos">
            {copy.tech.map((logo, index) => (
              <span key={index}>
                <Image
                  src={logo.logo}
                  alt={logo.name}
                  width={logo.width}
                  height={40}
                  unoptimized
                />
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
