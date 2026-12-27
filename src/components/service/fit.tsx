import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "@/components/landing/icons";
import { Reveal } from "@/components/landing/reveal";

export function Fit({
  yesTitle = "A good fit if…",
  yes,
  noTitle = "Not a fit if…",
  no,
  children,
}: {
  yesTitle?: string;
  yes: string[];
  noTitle?: string;
  no: string[];
  /** Line under the first list. Offers a call by default. */
  children?: ReactNode;
}) {
  return (
    <div className="sp-fit">
      <Reveal className="sp-fit-card">
        <h3>
          <Image
            src="/images/steps/fit-yes.svg"
            alt=""
            width={26}
            height={26}
            unoptimized
          />
          {yesTitle}
        </h3>
        <ul>
          {yes.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>
          {children ?? (
            <>
              Sounds like you?{" "}
              <Link href="/contact">
                Book a 20-min call <ArrowRight width={15} height={15} />
              </Link>
            </>
          )}
        </p>
      </Reveal>
      <Reveal className="sp-fit-card is-no" delay={0.08}>
        <h3>
          <Image
            src="/images/steps/fit-no.svg"
            alt=""
            width={26}
            height={26}
            unoptimized
          />
          {noTitle}
        </h3>
        <ul>
          {no.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}
