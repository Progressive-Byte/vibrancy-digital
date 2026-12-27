import Image from "next/image";

export function ContentHeroVisual() {
  return (
    <div className="co-hero">
      <div
        role="img"
        aria-label="Example: a 30-minute expert interview becomes a comparison page that brought 64 sign-ups in 30 days."
      >
        <Image
          className="co-hero-panel"
          src="/images/seo/panel.webp"
          alt=""
          fill
          sizes="(max-width: 1100px) 100vw, 540px"
          loading="eager"
        />
        <div className="co-interview">
          <Image
            src="/images/content/interview.webp"
            alt=""
            fill
            sizes="(max-width: 1100px) 78vw, 420px"
            loading="eager"
          />
        </div>
        <p className="co-interview-chip" aria-hidden="true">
          <i>
            <Image
              src="/images/content/mic.svg"
              alt=""
              width={10}
              height={14}
              unoptimized
            />
          </i>
          Expert interview · 30 min
        </p>
        <div className="co-page" aria-hidden="true">
          <span className="co-page-kind">Comparison page</span>
          <p className="co-page-title">
            Acme vs Rival: which fits a team that works offline?
          </p>
          <div className="co-page-quote">
            <p>
              “We built offline sync because field teams kept losing a day of
              work.”
            </p>
            <span>— Head of Product, from the interview</span>
          </div>
          <div className="co-page-foot">
            <span>This page, last 30 days</span>
            <b>64 sign-ups</b>
          </div>
        </div>
      </div>
    </div>
  );
}
