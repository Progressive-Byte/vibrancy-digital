import Image from "next/image";
import { Suspense } from "react";
import {
  ContactForm,
  PrefilledContactForm,
} from "@/components/contact/contact-form";
import { Faq } from "@/components/landing/faq";
import { ArrowRight } from "@/components/landing/icons";
import { LogoStrip } from "@/components/landing/intro-sections";
import { Reveal } from "@/components/landing/reveal";
import { getCopy, getSite } from "@/lib/cms";
import { entryMetadata } from "@/lib/entry-metadata";
import { serviceOptions } from "@/lib/contact-form";
import "@/components/contact/contact.css";

export async function generateMetadata() {
  const { seo } = await getCopy("contact");
  return entryMetadata({ path: "/contact", ...seo });
}

export default async function ContactPage() {
  const [{ contact, contactFaqs, services }, copy] = await Promise.all([
    getSite(),
    getCopy("contact"),
  ]);
  const { ways, next } = copy;
  const form = {
    email: contact.email,
    copy: copy.form,
    services: serviceOptions(services),
  };
  const bookingHref =
    contact.bookingUrl ||
    `mailto:${contact.email}?subject=${encodeURIComponent(ways.callTitle)}`;

  const options = [
    {
      icon: "calendar",
      title: ways.callTitle,
      text: ways.callText,
      href: bookingHref,
    },
    {
      icon: "mail",
      title: ways.emailTitle,
      text: contact.email,
      href: `mailto:${contact.email}`,
    },
    {
      icon: "pin",
      title: ways.officeTitle,
      text: [contact.address, ways.officeNote].filter(Boolean).join(" · "),
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`,
    },
  ];

  return (
    <main>
      <section className="ct-hero">
        <div className="vd-container ct-hero-inner">
          <div className="ct-left">
            <p className="vd-eyebrow">{copy.hero.label}</p>
            <h1>
              {copy.hero.title}{" "}
              <span className="vd-grad">{copy.hero.highlight}</span>
            </h1>
            <p className="ct-lead">{copy.hero.lead}</p>
            <ul className="ct-options">
              {options.map((option) => (
                <li key={option.icon}>
                  <a
                    className="ct-option"
                    href={option.href}
                    {...(option.href.startsWith("http") && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                  >
                    <span className="ct-option-icon">
                      <Image
                        src={`/images/icons/${option.icon}.svg`}
                        alt=""
                        width={20}
                        height={20}
                        unoptimized
                      />
                    </span>
                    <span className="ct-option-text">
                      <b>{option.title}</b>
                      <span>{option.text}</span>
                    </span>
                    <ArrowRight width={18} height={18} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <Suspense fallback={<ContactForm {...form} />}>
            <PrefilledContactForm {...form} />
          </Suspense>
        </div>
      </section>

      <LogoStrip />

      <section className="ct-next">
        <div className="vd-container">
          <Reveal>
            <p className="vd-eyebrow">{next.label}</p>
            <h2 className="vd-h2">
              {next.title}
              <br />
              <span className="vd-grad">{next.highlight}</span>
            </h2>
          </Reveal>
          <ol className="ct-steps">
            {next.steps.map((step, index) => (
              <li key={index}>
                <Reveal className="ct-step" delay={index * 0.08}>
                  <span className="ct-step-num" aria-hidden="true">
                    {step.num}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Faq {...copy.faq} items={contactFaqs} helpHref={bookingHref} />
    </main>
  );
}
