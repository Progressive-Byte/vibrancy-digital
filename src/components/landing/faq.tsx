"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { faqs } from "@/lib/content";
import { ArrowUpRight } from "./icons";
import { Reveal } from "./reveal";
import "./faq-cta.css";

const EASE = [0.22, 1, 0.36, 1] as const;
const HELP_FACES = [
  "/images/people/screen-shot.png",
  "/images/people/amy.png",
  "/images/people/roderick.png",
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();

  return (
    <section className="faq" id="faq">
      <div className="vd-container faq-inner">
        <div className="faq-left">
          <Reveal>
            <p className="vd-eyebrow">(12) FAQ</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="vd-h2 faq-title">Questions, answered.</h2>
          </Reveal>

          <Reveal delay={0.14} y={30}>
            <div className="faq-help">
              <div className="faq-avatars">
                {HELP_FACES.map((src) => (
                  <Image
                    key={src}
                    src={src}
                    alt=""
                    width={44}
                    height={44}
                  />
                ))}
              </div>
              <h3>Still deciding?</h3>
              <p>
                Talk to a strategist for 20 minutes. No pitch deck, just an
                honest look at your growth.
              </p>
              <a className="faq-cta" href="#contact">
                Book a 20-min call
                <span>
                  <ArrowUpRight width={13} height={13} />
                </span>
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12} y={28} className="faq-list">
          {faqs.map((item, index) => {
            const isOpen = open === index;
            return (
              <div
                key={item.question}
                className={`faq-item ${isOpen ? "is-open" : ""}`}
              >
                <button
                  type="button"
                  id={`faq-trigger-${index}`}
                  className="faq-q"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${index}`}
                  onClick={() => setOpen(isOpen ? null : index)}
                >
                  <span>{item.question}</span>
                  <span className="faq-icon" aria-hidden="true" />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${index}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${index}`}
                      className="faq-a"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={
                        reduce
                          ? { duration: 0 }
                          : { duration: 0.42, ease: EASE }
                      }
                    >
                      <p>{item.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
