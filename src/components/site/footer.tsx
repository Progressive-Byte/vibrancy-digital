import Link from "next/link";
import { ArrowUpRight, BrandMark } from "@/components/landing/icons";
import { Reveal } from "@/components/landing/reveal";
import { serviceHref } from "@/lib/services";
import { getCopy, getSite } from "@/lib/cms";
import "./footer.css";

const socials = [
  { label: "in", name: "LinkedIn", key: "linkedin" },
  { label: "X", name: "X", key: "x" },
  { label: "IG", name: "Instagram", key: "instagram" },
  { label: "Be", name: "Behance", key: "behance" },
] as const;

export async function Footer() {
  const [{ contact, services, socials: links }, { footer }] = await Promise.all(
    [getSite(), getCopy("menu")],
  );
  return (
    <footer className="ft">
      <div className="vd-container">
        <div className="ft-cols">
          <Reveal className="ft-brand">
            <div className="ft-logo">
              <BrandMark />
              <span>
                Vibrancy <b>Digital</b>
              </span>
            </div>
            <p className="ft-desc">{footer.text}</p>
            <div className="ft-socials">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={links[social.key] || "#top"}
                  {...(links[social.key] && {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  })}
                  aria-label={social.name}
                  className="ft-social"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal className="ft-col" delay={0.06}>
            <p className="ft-col-title">{footer.servicesTitle}</p>
            <ul>
              {services.map((service) => (
                <li key={service.name}>
                  <Link href={serviceHref(service)}>{service.name}</Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="ft-col" delay={0.1}>
            <p className="ft-col-title">{footer.companyTitle}</p>
            <ul>
              {footer.links.map((item, index) => (
                <li key={index}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="ft-col ft-touch" delay={0.14}>
            <p className="ft-col-title">{footer.touchTitle}</p>
            <ul>
              <li>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
              <li>{contact.phone}</li>
              <li>{contact.address}</li>
            </ul>
            <Link className="ft-call" href="/contact">
              {footer.call}
              <span>
                <ArrowUpRight width={13} height={13} />
              </span>
            </Link>
          </Reveal>
        </div>
      </div>

      <div className="ft-mark-wrap" aria-hidden="true">
        <span className="ft-glow" />
        <span className="ft-giant">VIBRANCY</span>
      </div>

      <div className="vd-container">
        <div className="ft-bottom">
          <p>{footer.copyright}</p>
          <div className="ft-legal">
            {footer.legal.map((item, index) => (
              <Link key={index} href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
