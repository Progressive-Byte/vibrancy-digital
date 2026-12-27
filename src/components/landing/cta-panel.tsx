"use client";

import Form from "next/form";
import Image from "next/image";
import { type FormEvent, type ReactNode, useRef, useState } from "react";
import { contactLimits } from "@/lib/contact-form";
import { ArrowRight } from "./icons";
import { Reveal } from "./reveal";
import "./faq-cta.css";

export function CtaPanel({
  label,
  title,
  highlight,
  body,
  fieldLabel,
  placeholder,
  error,
  wide,
  button,
  note,
  fine,
  faces,
  service,
  children,
}: {
  label: string;
  title: string;
  highlight: string;
  body: string;
  fieldLabel: string;
  placeholder: string;
  /** Shown when the address field is empty. */
  error: string;
  wide: boolean;
  button: string;
  note: string;
  fine: string;
  faces: { photo: string }[];
  service?: string;
  children?: ReactNode;
}) {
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
                  className={`cta-form ${wide ? "is-wide" : ""}`}
                  action="/contact"
                  onSubmit={handleSubmit}
                  noValidate
                >
                  <div
                    className={`cta-form-inner ${invalid ? "is-invalid" : ""}`}
                  >
                    <label className="sr-only" htmlFor="cta-url">
                      {fieldLabel}
                    </label>
                    <input
                      ref={inputRef}
                      id="cta-url"
                      name="website"
                      type="text"
                      inputMode="url"
                      autoComplete="url"
                      placeholder={placeholder}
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
                      {error}
                    </p>
                  )}
                </Form>
              </Reveal>

              <Reveal delay={0.26}>
                <div className="cta-strategist">
                  <div className="cta-avatars">
                    {faces.map(({ photo }, index) => (
                      <Image
                        key={index}
                        src={photo}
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
                <p className="cta-fine">{fine}</p>
              </Reveal>
            </div>
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
