import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowRight } from "@/components/landing/icons";
import { Reveal } from "@/components/landing/reveal";

type Pain = {
  who: string;
  quote: string;
  fix: string;
};

export function PainLines({ src }: { src: string }) {
  return (
    <Image
      className="sp-lines"
      src={src}
      alt=""
      width={200}
      height={150}
      unoptimized
    />
  );
}

export function PainCards({
  pains,
  fixLabel,
  art,
}: {
  pains: Pain[];
  fixLabel: string;
  /** Small drawings of the symptoms, on a 216 × 166 canvas. */
  art: { art: ReactNode }[];
}) {
  return (
    <ul className="sp-pains">
      {pains.map((pain, index) => (
        <li key={index}>
          <Reveal className="sp-pain" delay={(index % 2) * 0.08}>
            <div className="sp-symptom" aria-hidden="true">
              <div>{art[index]?.art}</div>
            </div>
            <div className="sp-pain-text">
              <p className="sp-label">{pain.who}</p>
              <h3>{pain.quote}</h3>
              <p className="sp-fix-label">{fixLabel}</p>
              <p className="sp-fix">
                <span aria-hidden="true">
                  <ArrowRight width={14} height={14} />
                </span>
                {pain.fix}
              </p>
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
