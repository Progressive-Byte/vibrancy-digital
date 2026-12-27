import type { Metadata } from "next";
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
import { contactFaqs, contactSteps } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import "@/components/contact/contact.css";

const description =
  "Tell us where you are and what you need. A senior strategist at Vibrancy Digital reads every message and replies within one working day.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    url: "/contact",
    title: `Contact | ${siteConfig.name}`,
    description,
    images: "/opengraph-image",
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact | ${siteConfig.name}`,
    description,
    images: "/opengraph-image",
  },
};

const bookingHref =
  siteConfig.bookingUrl ||
  `mailto:${siteConfig.email}?subject=${encodeURIComponent("Book a 20-minute call")}`;

const options = [
  {
    icon: "calendar",
    title: "Book a 20-minute call",
    text: "Pick a time that suits you",
    href: bookingHref,
  },
  {
    icon: "mail",
    title: "Email us",
    text: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: "pin",
    title: "Office",
    text: "Dhaka, Bangladesh · GMT+6, working worldwide",
    href: "https://www.google.com/maps/search/?api=1&query=Dhaka%2C+Bangladesh",
  },
];

export default function ContactPage() {
  return (
    <main>
      <section className="ct-hero">
        <div className="vd-container ct-hero-inner">
          <div className="ct-left">
            <p className="vd-eyebrow">Contact us</p>
            <h1>
              Let’s talk about <span className="vd-grad">your growth.</span>
            </h1>
            <p className="ct-lead">
              Tell us where you are and what you need. A senior strategist reads
              every message — no bots, no sales scripts.
            </p>
            <ul className="ct-options">
              {options.map((option) => (
                <li key={option.title}>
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
          <Suspense fallback={<ContactForm />}>
            <PrefilledContactForm />
          </Suspense>
        </div>
      </section>

      <LogoStrip />

      <section className="ct-next">
        <div className="vd-container">
          <Reveal>
            <p className="vd-eyebrow">What happens next</p>
            <h2 className="vd-h2">
              Three steps,
              <br />
              <span className="vd-grad">no pressure.</span>
            </h2>
          </Reveal>
          <ol className="ct-steps">
            {contactSteps.map((step, index) => (
              <li key={step.num}>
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

      <Faq
        label="FAQ"
        items={contactFaqs}
        helpTitle="Prefer to talk?"
        helpHref={bookingHref}
      />
    </main>
  );
}
