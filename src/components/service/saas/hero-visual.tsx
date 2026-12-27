import Image from "next/image";

export function SaasHeroVisual() {
  return (
    <div className="sa-hero">
      <div
        role="img"
        aria-label="Example payback curve: a new user costs $38 to win, pays that back on day 47 and is profitable by day 90."
      >
        <Image
          className="sa-hero-panel"
          src="/images/saas/panel.webp"
          alt=""
          fill
          sizes="(max-width: 1100px) 100vw, 540px"
          loading="eager"
        />
        <div className="sa-payback" aria-hidden="true">
          <p className="sa-payback-label">Profit per user</p>
          <p className="sa-payback-day">
            <b>Day 47</b> to pay back each new user
          </p>
          <Image
            className="sa-curve sp-draw"
            src="/images/saas/curve.svg"
            alt=""
            width={400}
            height={170}
            unoptimized
            loading="eager"
          />
          <span className="sp-dark-tag">Paid back</span>
          <span className="sa-axis is-cost">−$38 CAC</span>
          <span className="sa-axis is-zero">$0</span>
          <span className="sa-axis is-end">Day 90</span>
        </div>
        <Image
          className="sa-coin is-shadow"
          src="/images/saas/coin.webp"
          alt=""
          width={420}
          height={420}
          sizes="140px"
        />
        <Image
          className="sa-coin"
          src="/images/saas/coin.webp"
          alt=""
          width={420}
          height={420}
          sizes="140px"
        />
      </div>
    </div>
  );
}
