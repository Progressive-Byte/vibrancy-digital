import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/landing/icons";
import { Reveal } from "@/components/landing/reveal";
import { getCopy } from "@/lib/cms";

export async function Fit({
  yes,
  no,
  href = "/contact",
  ...own
}: {
  yes: string[];
  no: string[];
  /** Where the line under the first list leads. */
  href?: string;
  yesTitle?: string;
  noTitle?: string;
  line?: string;
  link?: string;
}) {
  const { fit } = await getCopy("shared");
  const { yesTitle, noTitle, line, link } = { ...fit, ...own };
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
          {line}{" "}
          <Link href={href}>
            {link} <ArrowRight width={15} height={15} />
          </Link>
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
