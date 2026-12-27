import Image from "next/image";

const split = [
  { cents: "35¢", channel: "SEO", color: "#2f5bff" },
  { cents: "25¢", channel: "Paid", color: "#8b6cff" },
  { cents: "20¢", channel: "Content", color: "#b7c4ff" },
  { cents: "20¢", channel: "AI search", color: "#19a7f0" },
];

export function StrategyHeroVisual() {
  return (
    <div className="st-hero">
      <div>
        <Image
          className="st-halo"
          src="/images/strategy/halo.svg"
          alt=""
          width={320}
          height={320}
          unoptimized
        />
        <Image
          className="st-streams sp-draw"
          src="/images/strategy/streams.svg"
          alt=""
          width={240}
          height={650}
          unoptimized
          loading="eager"
        />
        <div className="st-coin">
          <Image
            src="/images/strategy/coin-ring.svg"
            alt=""
            width={120}
            height={120}
            unoptimized
          />
          <b>$1</b>
        </div>
        <p className="st-coin-label">Your next dollar</p>
        <ul>
          {split.map((item) => (
            <li key={item.channel}>
              <i style={{ background: item.color }} />
              <div>
                <b>{item.cents}</b>
                <span>{item.channel}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
