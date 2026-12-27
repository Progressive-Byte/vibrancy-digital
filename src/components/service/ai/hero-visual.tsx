import Image from "next/image";
import { aiShortlist } from "@/lib/ai-page";

export function AiHeroVisual() {
  return (
    <div className="ai-hero">
      <div>
        <Image
          className="ai-hero-panel"
          src="/images/ai/panel.webp"
          alt=""
          width={1080}
          height={1200}
          sizes="(max-width: 1100px) 100vw, 540px"
          loading="eager"
        />
        <p className="ai-prompt">
          What’s the best project tool for field teams?
        </p>
        <div className="ai-answer">
          <p className="ai-answer-label">
            <Image
              src="/images/ai/spark.svg"
              alt=""
              width={22}
              height={22}
              unoptimized
            />
            AI answer
          </p>
          <p>Here are three strong options for field teams:</p>
          <ol>
            {aiShortlist.map((option, index) => (
              <li key={option.name}>
                <span aria-hidden="true">{index + 1}</span>
                <p>
                  <b>{option.name}</b>
                  {option.text}
                </p>
                {index === 0 && <em>That’s you</em>}
              </li>
            ))}
          </ol>
        </div>
        <Image
          className="ai-wand"
          src="/images/ai/wand.webp"
          alt=""
          width={160}
          height={160}
          loading="eager"
        />
      </div>
    </div>
  );
}
