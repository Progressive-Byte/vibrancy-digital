"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import type { FormEvent } from "react";
import { useRef, useState } from "react";
import { ArrowUpRight, CheckIcon } from "./icons";
import { Reveal } from "./reveal";
import "./faq-cta.css";

const EASE = [0.22, 1, 0.36, 1] as const;
const FACES = [
  "/images/people/screen-shot.png",
  "/images/people/amy.png",
  "/images/people/roderick.png",
];

export function FinalCta() {
  const [url, setUrl] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [invalid, setInvalid] = useState(false);
  const reduce = useReducedMotion();
  const inputRef = useRef<HTMLInputElement>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!url.trim()) {
      setInvalid(true);
      inputRef.current?.focus();
      window.setTimeout(() => setInvalid(false), 500);
      return;
    }
    setSubmitted(true);
  }

  return (
    <section className="cta" id="contact">
      <div className="vd-container">
        <Reveal y={34}>
          <div className="cta-panel">
            <div className="cta-grid" aria-hidden="true" />
            <div className="cta-rays" aria-hidden="true">
              <span className="cta-rays-spin" />
            </div>
            <div className="cta-fade" aria-hidden="true" />
            <svg
              className="cta-prism"
              viewBox="0 0 120 104"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="cta-prism-g" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#eaf1ff" stopOpacity="0.95" />
                  <stop offset="0.45" stopColor="#7f9cff" />
                  <stop offset="1" stopColor="#2544e8" />
                </linearGradient>
              </defs>
              <path
                d="M60 4 114 96H6Z"
                fill="url(#cta-prism-g)"
                stroke="#ffffff"
                strokeOpacity="0.6"
                strokeWidth="1.5"
              />
              <path d="M60 24 92 78H60Z" fill="#ffffff" opacity="0.28" />
            </svg>

            <div className="cta-content">
              <Reveal>
                <p className="vd-eyebrow">(13) LET&rsquo;S TALK GROWTH</p>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="vd-h2 cta-title">
                  Ready to be{" "}
                  <span className="vd-grad">impossible to ignore?</span>
                </h2>
              </Reveal>
              <Reveal delay={0.14}>
                <p className="vd-body cta-body">
                  Get a free growth audit of your product — SEO, ads, funnel and
                  AI visibility — with the three quickest wins we&rsquo;d go
                  after first.
                </p>
              </Reveal>

              <Reveal delay={0.2} className="cta-form-wrap">
                <form className="cta-form" onSubmit={handleSubmit} noValidate>
                  <AnimatePresence mode="wait" initial={false}>
                    {!submitted ? (
                      <motion.div
                        key="form"
                        className={`cta-form-inner ${
                          invalid ? "is-invalid" : ""
                        }`}
                        initial={
                          reduce ? false : { opacity: 0, y: 8 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduce ? undefined : { opacity: 0, y: -8 }}
                        transition={{ duration: 0.3, ease: EASE }}
                      >
                        <label className="sr-only" htmlFor="cta-url">
                          Your product or website URL
                        </label>
                        <input
                          ref={inputRef}
                          id="cta-url"
                          name="website"
                          type="text"
                          inputMode="url"
                          autoComplete="url"
                          placeholder="yourproduct.com"
                          value={url}
                          aria-invalid={invalid}
                          onChange={(event) => setUrl(event.target.value)}
                        />
                        <motion.button
                          type="submit"
                          className="cta-submit"
                          whileTap={reduce ? undefined : { scale: 0.97 }}
                        >
                          Get my free audit
                          <span className="cta-submit-arrow">
                            <ArrowUpRight width={17} height={17} />
                          </span>
                        </motion.button>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="done"
                        className="cta-done"
                        role="status"
                        initial={reduce ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduce ? undefined : { opacity: 0, y: -8 }}
                        transition={{ duration: 0.35, ease: EASE }}
                      >
                        <span className="cta-done-icon">
                          <CheckIcon width={18} height={18} />
                        </span>
                        <div>
                          <b>Request received</b>
                          <span>
                            Your audit is on its way — expect it in your inbox
                            within 48 hours.
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              </Reveal>

              <Reveal delay={0.26}>
                <div className="cta-strategist">
                  <div className="cta-avatars">
                    {FACES.map((src) => (
                      <Image
                        key={src}
                        src={src}
                        alt=""
                        width={36}
                        height={36}
                      />
                    ))}
                  </div>
                  <span>
                    Your audit is prepared personally by a senior strategist
                  </span>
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
      </div>
    </section>
  );
}
