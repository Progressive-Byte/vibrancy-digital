import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@/components/landing/icons";
import { getCopy, getSite } from "@/lib/cms";
import { type ServiceTheme, serviceHref } from "@/lib/services";

export async function OtherServices({ current }: { current: ServiceTheme }) {
  const [{ services }, { other }] = await Promise.all([
    getSite(),
    getCopy("shared"),
  ]);
  return (
    <nav className="sp-other" aria-labelledby="other-services">
      <div className="sp-other-head">
        <h2 className="vd-eyebrow" id="other-services">
          {other.title}
        </h2>
        <Link href="/#services">
          {other.link} <ArrowRight width={16} height={16} />
        </Link>
      </div>
      <ul>
        {services
          .filter((service) => service.theme !== current)
          .map((service) => (
            <li key={service.theme}>
              <Link href={serviceHref(service)}>
                <Image
                  className={service.theme === "ai" ? "is-ai" : undefined}
                  src={`/images/services/${service.theme === "ai" ? "ai-card" : service.theme}.webp`}
                  alt=""
                  width={92}
                  height={92}
                />
                <span>{service.name}</span>
                <span className="sp-other-arrow">
                  <ArrowUpRight width={16} height={16} />
                </span>
              </Link>
            </li>
          ))}
      </ul>
    </nav>
  );
}
