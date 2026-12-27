import Image from "next/image";
import { BrowserFrame } from "../browser-frame";

const blocks = [
  { name: "Hero", image: "hero" },
  { name: "Social proof", image: "proof" },
  { name: "Offer banner", image: "offer", editing: true },
  { name: "Reviews", image: "reviews" },
];

export function WebHeroVisual() {
  return (
    <div className="we-hero">
      <div
        role="img"
        aria-label="A client’s online store next to its page blocks. Marketing has just edited and published the offer banner."
      >
        <Image
          className="we-hero-panel"
          src="/images/web/panel.webp"
          alt=""
          width={1040}
          height={1200}
          sizes="(max-width: 1100px) 87vw, 520px"
          loading="eager"
        />
        <BrowserFrame className="we-hero-site">
          <div>
            <Image
              src="/images/web/moss.webp"
              alt=""
              fill
              sizes="(max-width: 1100px) 84vw, 500px"
              loading="eager"
            />
          </div>
        </BrowserFrame>
        <div className="we-blocks" aria-hidden="true">
          <p>Home page · Blocks</p>
          {blocks.map((block) => (
            <div key={block.name} className={block.editing ? "is-editing" : ""}>
              <Image
                src={`/images/web/block-${block.image}.webp`}
                alt=""
                width={78}
                height={78}
                unoptimized
              />
              <b>{block.name}</b>
              <span>{block.editing ? "Editing" : "Live"}</span>
            </div>
          ))}
        </div>
        <div className="we-toast" aria-hidden="true">
          <Image
            src="/images/web/avatar.webp"
            alt=""
            width={72}
            height={72}
            unoptimized
          />
          <p>
            <b>Offer updated by Marketing</b>
            Published 2 min ago
          </p>
          <Image
            className="we-toast-done"
            src="/images/web/done.svg"
            alt=""
            width={18}
            height={18}
            unoptimized
          />
        </div>
      </div>
    </div>
  );
}
