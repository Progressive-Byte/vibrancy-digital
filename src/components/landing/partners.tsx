import { partners, ratings, techLogos } from "@/lib/content";
import Image from "next/image";
import { CheckIcon } from "./icons";
import { Reveal } from "./reveal";
import "./later-sections.css";

type MarkName =
  | "google"
  | "meta"
  | "hubspot"
  | "semrush"
  | "shopify"
  | "microsoft"
  | "clutch"
  | "g2";

function PartnerMark({ mark }: { mark: MarkName }) {
  if (mark === "microsoft") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="pm pm-microsoft">
        <rect x="2" y="2" width="9.2" height="9.2" fill="#F25022" />
        <rect x="12.8" y="2" width="9.2" height="9.2" fill="#7FBA00" />
        <rect x="2" y="12.8" width="9.2" height="9.2" fill="#00A4EF" />
        <rect x="12.8" y="12.8" width="9.2" height="9.2" fill="#FFB900" />
      </svg>
    );
  }
  if (mark === "shopify") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="pm pm-shopify">
        <path
          d="M5.4 7.5 4 20.2l11.4 1.8L18 7.6l-4.7-.6c-.9-2.6-2.1-3.6-3.4-3.6-2 0-3.8 2.2-4.5 4.1Z"
          fill="#95BF47"
        />
        <path
          d="M12.7 2.4c.7.9 1.3 2.4 1.6 4.7l-3.4-.6c.4-2.6 1.3-4.1 1.8-4.1Z"
          fill="#5E8E3E"
        />
        <path
          d="M10.2 10.4c.8-.5 2-.8 3.2-.6l.4 1.6c-1-.2-2.1 0-2.7.6-.5.5-.4 1.1.2 1.4 1 .5 2.6.9 2.6 2.6 0 1.9-1.5 3.3-3.9 3.3-1.5 0-2.8-.5-3.6-1.2l.6-1.5c.7.5 1.7.9 2.6.9 1 0 1.6-.5 1.6-1.2 0-.9-1.3-1.1-2.3-1.6-1-.4-1.6-1.2-1.6-2.3 0-1.4 1.2-2.7 2.9-3Z"
          fill="#fff"
        />
      </svg>
    );
  }
  if (mark === "hubspot") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="pm pm-hubspot">
        <circle cx="12" cy="12.5" r="4.2" fill="#FF7A59" />
        <path
          d="M12 8.3V4.6M12 4.6a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2ZM8.6 15l-2.6 2.6M15.4 15l2.6 2.6"
          stroke="#FF7A59"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="18" cy="17.6" r="1.4" fill="#FF7A59" />
        <circle cx="6" cy="17.6" r="1.4" fill="#FF7A59" />
        <circle cx="12" cy="12.5" r="1.5" fill="#fff" opacity="0.75" />
      </svg>
    );
  }
  if (mark === "meta") {
    return (
      <svg viewBox="0 0 32 20" aria-hidden="true" className="pm pm-meta">
        <path
          d="M3 14.5c0 2 1.3 3.2 2.7 3.2 2 0 3.2-1.6 5.6-5.7l2.7-4.6C15.5 4.5 17 3 19.3 3 22.3 3 24.7 5.5 25.9 8.4c1 2.4 1.4 4.7 1.4 6.3 0 2-1.1 3-2.5 3-2 0-3.3-1.7-5.7-5.8l-1.2-2-2 3.4C13.2 17 11.6 17.7 9.3 17.7 6.3 17.7 4.7 16 4.7 13.5"
          fill="none"
          stroke="#0866FF"
          strokeWidth="4.4"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (mark === "semrush") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="pm pm-semrush">
        <path
          d="M14.8 2.4c3.8 2.3 6.1 5.4 6.1 9.2 0 5-3.9 9.2-8.8 9.2S3.2 16.7 3.2 11.6c0-3.2 1.8-6 4.7-8.2l2 3.7C8 8.5 7 10 7 12c0 3 2.2 5.2 5 5.2s4.9-2.2 4.9-5.3c0-1.9-1-3.7-2.7-5.4Z"
          fill="#FF642D"
        />
        <path
          d="M10.5 22v-7.4l4-1.7V22Z"
          fill="#3A82F7"
        />
      </svg>
    );
  }
  if (mark === "clutch") {
    return (
      <span className="pm pm-text pm-clutch" aria-hidden="true">
        C
      </span>
    );
  }
  if (mark === "g2") {
    return (
      <span className="pm pm-text pm-g2" aria-hidden="true">
        G2
      </span>
    );
  }
  return (
    <span className="pm pm-text pm-google" aria-hidden="true">
      G
    </span>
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
              Certified on the platforms{" "}
              <span className="vd-grad">your customers use.</span>
            </h2>
          </Reveal>
        </div>

        <div className="pt-grid">
          <div className="pt-badges">
            {partners.map((partner, index) => (
              <Reveal
                key={partner.name}
                delay={index * 0.06}
                className="pt-badge-wrap"
              >
                <div className="pt-badge">
                  <div className="pt-plate">
                    <PartnerMark mark={partner.mark} />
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
                      <span className="pt-rating-plate">
                        <PartnerMark mark={rating.mark} />
                      </span>
                      <span>{rating.platform}</span>
                    </div>
                    <div className="pt-rating-avatars">
                      {rating.avatars.map((src) => (
                        <Image
                          key={src}
                          src={src}
                          alt=""
                          width={36}
                          height={36}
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
              <span key={logo}>
                <i aria-hidden="true" />
                {logo}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
