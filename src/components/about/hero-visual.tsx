import Image from "next/image";

export function AboutHeroVisual() {
  return (
    <div className="ab-hero">
      <div>
        <Image
          className="ab-hero-panel"
          src="/images/about/panel.webp"
          alt=""
          width={1080}
          height={1200}
          sizes="(max-width: 1100px) 100vw, 540px"
          loading="eager"
        />
        <Image
          className="ab-hero-photo"
          src="/images/about/office.webp"
          alt="Two people talking at a round table in a bright office"
          width={700}
          height={477}
          sizes="(max-width: 1100px) 82vw, 440px"
          loading="eager"
        />
        <div className="ab-focus">
          <p className="ab-focus-label">We only work with</p>
          <ul className="ab-focus-chips">
            <li>SaaS</li>
            <li>Mobile apps</li>
            <li>Software</li>
          </ul>
          <p className="ab-focus-no">
            <s>Restaurants, retail, real estate, clinics</s>…
          </p>
          <p className="ab-focus-say">Everything else, we say no to.</p>
          <div className="ab-focus-team">
            <div aria-hidden="true">
              {[1, 2, 3, 4].map((face) => (
                <Image
                  key={face}
                  src={`/images/about/face-${face}.webp`}
                  alt=""
                  width={41}
                  height={41}
                />
              ))}
            </div>
            <p>
              <b>Senior people on every account</b>
              No hand-offs to juniors
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
