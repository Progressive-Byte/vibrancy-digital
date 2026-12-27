"use client";

import Form from "next/form";
import Image from "next/image";
import { type FormEvent, type ReactNode, useRef, useState } from "react";
import { contactLimits } from "@/lib/contact-form";
import { ArrowRight } from "./icons";
import { Reveal } from "./reveal";
import "./faq-cta.css";

const WEBSITE_FIELD = {
  label: "Your product or website URL",
  placeholder: "yourproduct.com",
  error: "Please enter your website address first.",
};

const FACES = [
  "/images/people/about-03.webp",
  "/images/people/amy.png",
  "/images/people/about-02.webp",
];

export function FinalCta({
  label = "(13) LET’S TALK GROWTH",
  title = "Ready to be",
  highlight = "impossible to ignore?",
  body = "Get a free growth audit of your product — SEO, ads, funnel and AI visibility — with the three quickest wins we’d go after first.",
  field,
  button = "Get my free audit",
  note = "Your audit is prepared personally by a senior strategist",
  service,
  children,
}: {
  label?: string;
  title?: string;
  highlight?: string;
  body?: string;
  /** Replaces the wording of the address field, with a wider form. */
  field?: typeof WEBSITE_FIELD;
  button?: string;
  note?: string;
  /** Preselects this service in the contact form. */
  service?: string;
  /** Rendered under the panel. */
  children?: ReactNode;
}) {
  const input = field ?? WEBSITE_FIELD;
  const [invalid, setInvalid] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    if (inputRef.current?.value.trim()) return;
    event.preventDefault();
    setInvalid(true);
    inputRef.current?.focus();
  }

  return (
    <section className="cta" id="contact">
      <div className="vd-container">
        <Reveal y={34}>
          <div className="cta-panel">
            <div className="cta-grid" aria-hidden="true" />
            <div className="cta-rays" aria-hidden="true">
              <Image
                src="/images/objects/rays.svg"
                alt=""
                width={2723}
                height={1152}
                unoptimized
              />
            </div>
            <div className="cta-fade" aria-hidden="true" />
            <Image
              src="/images/objects/prism.svg"
              alt=""
              width={184}
              height={158}
              className="cta-prism"
              unoptimized
            />

            <div className="cta-content">
              <Reveal>
                <p className="vd-eyebrow">{label}</p>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="vd-h2 cta-title">
                  {title} <span className="vd-grad">{highlight}</span>
                </h2>
              </Reveal>
              <Reveal delay={0.14}>
                <p className="vd-body cta-body">{body}</p>
              </Reveal>

              <Reveal delay={0.2} className="cta-form-wrap">
                {/* Hands the address to the contact form, which asks for the rest. */}
                <Form
                  className={`cta-form ${field ? "is-wide" : ""}`}
                  action="/contact"
                  onSubmit={handleSubmit}
                  noValidate
                >
                  <div className={`cta-form-inner ${invalid ? "is-invalid" : ""}`}>
                    <label className="sr-only" htmlFor="cta-url">
                      {input.label}
                    </label>
                    <input
                      ref={inputRef}
                      id="cta-url"
                      name="website"
                      type="text"
                      inputMode="url"
                      autoComplete="url"
                      placeholder={input.placeholder}
                      maxLength={contactLimits.website}
                      required
                      aria-invalid={invalid || undefined}
                      aria-describedby={invalid ? "cta-url-error" : undefined}
                      onInput={() => setInvalid(false)}
                    />
                    {service && (
                      <input type="hidden" name="service" value={service} />
                    )}
                    <button type="submit" className="cta-submit">
                      <span>{button}</span>
                      <span className="cta-submit-arrow">
                        <ArrowRight width={17} height={17} />
                      </span>
                    </button>
                  </div>
                  {invalid && (
                    <p className="cta-error" id="cta-url-error" role="alert">
                      {input.error}
                    </p>
                  )}
                </Form>
              </Reveal>

              <Reveal delay={0.26}>
                <div className="cta-strategist">
                  <div className="cta-avatars">
                    {FACES.map((src) => (
                      <Image
                        key={src}
                        src={src}
                        alt=""
                        width={41}
                        height={41}
                      />
                    ))}
                  </div>
                  <span>{note}</span>
                </div>
              </Reveal>

              <Reveal delay={0.32}>
                <p className="cta-fine">
                  Free · Delivered in 48 hours · No obligation
                </p>
              </Reveal>
            </div>
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
