import { partners, ratings, techLogos } from "@/lib/content";
import Image from "next/image";
import { CheckIcon } from "./icons";
import { Reveal } from "./reveal";
import "./later-sections.css";

export function PartnerBadges() {
  return (
    <div className="pt-badges">
      {partners.map((partner, index) => (
        <Reveal
          key={partner.name}
          delay={index * 0.06}
          className="pt-badge-wrap"
        >
          <div className="pt-badge">
            <div className="pt-plate">
              <Image
                {...partner.logo}
                alt=""
                unoptimized={partner.logo.src.endsWith(".svg")}
              />
            </div>
            <div className="pt-name">
              <b>{partner.name}</b>
              <span>{partner.role}</span>
            </div>
            <div className="pt-verified">
              <CheckIcon width={10} height={10} />
              VERIFIED
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function Partners() {
  return (
    <section className="pt" id="partners">
      <div className="vd-container">
        <div className="pt-head">
          <Reveal>
            <p className="vd-eyebrow">(07) PARTNERS &amp; RECOGNITION</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="vd-h2">
              Certified on the platforms
              <br />
              <span className="vd-grad">your customers use.</span>
            </h2>
          </Reveal>
        </div>

        <div className="pt-grid">
          <PartnerBadges />

          <div className="pt-ratings">
            {ratings.map((rating, index) => (
              <Reveal
                key={rating.platform}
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
                          {...rating.logo}
                          alt={rating.wordmark ? rating.platform : ""}
                          unoptimized={rating.logo.src.endsWith(".svg")}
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
            <p>ALSO BACKED BY &amp; BUILDING WITH</p>
            <span aria-hidden="true" />
          </div>
          <div className="pt-tech-logos">
            {techLogos.map((logo) => (
              <span key={logo.name}>
                <Image
                  src={logo.src}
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
