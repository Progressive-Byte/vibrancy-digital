import Image from "next/image";

export function SeoHeroVisual() {
  return (
    <div className="seo-hero">
      <Image
        className="seo-hero-panel"
        src="/images/seo/panel.webp"
        alt=""
        fill
        sizes="(max-width: 1100px) 90vw, 540px"
        loading="eager"
        fetchPriority="high"
      />
      <div className="seo-demos">
        <p className="sp-label">Demos from search</p>
        <p className="seo-demos-count">
          <b>37</b> demos this month, up from 9
        </p>
        <div className="seo-demos-chart">
          <Image
            className="sp-draw"
            src="/images/seo/demos-curve.svg"
            alt="Line chart: demos climb steeply after the comparison pages go live, while traffic rises slowly."
            width={400}
            height={170}
            unoptimized
          />
          <span className="sp-dark-tag">Comparison pages go live</span>
        </div>
        <div className="seo-demos-legend" aria-hidden="true">
          <span>Month 0</span>
          <span>
            <i className="is-demos" />
            <b>Demos</b>
            <i />
            Traffic
          </span>
          <span>Month 12</span>
        </div>
      </div>
      {["seo-search-shadow", "seo-search"].map((name) => (
        <Image
          key={name}
          className={name}
          src="/images/seo/search.webp"
          alt=""
          width={280}
          height={280}
        />
      ))}
    </div>
  );
}
