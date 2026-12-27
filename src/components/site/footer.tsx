import Link from "next/link";
import { ArrowUpRight, BrandMark } from "@/components/landing/icons";
import { Reveal } from "@/components/landing/reveal";
import { footerCompany } from "@/lib/content";
import { serviceHref, services } from "@/lib/services";
import { siteConfig } from "@/lib/site";
import "./footer.css";

const socials = [
  { label: "in", name: "LinkedIn" },
  { label: "X", name: "X" },
  { label: "IG", name: "Instagram" },
  { label: "Be", name: "Behance" },
];

export function Footer() {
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
            <p className="ft-desc">
              Growth marketing for SaaS, apps and software companies that want
              to be impossible to ignore.
            </p>
            <div className="ft-socials">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href="#top"
                  aria-label={social.name}
                  className="ft-social"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal className="ft-col" delay={0.06}>
            <p className="ft-col-title">SERVICES</p>
            <ul>
              {services.map((service) => (
                <li key={service.name}>
                  <Link href={serviceHref(service)}>{service.name}</Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="ft-col" delay={0.1}>
            <p className="ft-col-title">COMPANY</p>
            <ul>
              {footerCompany.map((item) => (
                <li key={item.label}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="ft-col ft-touch" delay={0.14}>
            <p className="ft-col-title">GET IN TOUCH</p>
            <ul>
              <li>
                <a href={`mailto:${siteConfig.email}`}>
                  {siteConfig.email}
                </a>
              </li>
              <li>+880 1XXX-XXXXXX</li>
              <li>Dhaka, Bangladesh</li>
            </ul>
            <Link className="ft-call" href="/contact">
              Book a strategy call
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
          <p>© 2026 Vibrancy Digital. All rights reserved.</p>
          <div className="ft-legal">
            <a href="#top">Privacy policy</a>
            <a href="#top">Terms</a>
            <a href="#top">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
