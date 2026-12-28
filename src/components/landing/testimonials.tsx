"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import type { Site } from "@/lib/cms";
import type { Copies } from "@/lib/copy";
import { ArrowLeft, ArrowRight } from "./icons";
import { Reveal } from "./reveal";
import "./testimonials.css";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Testimonials({
  items: testimonials,
  copy,
}: {
  items: Site["testimonials"];
  copy: Copies["home"]["reviews"];
}) {
  const [[index, direction], setState] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const count = testimonials.length;

  const paginate = useCallback(
    (dir: number) => {
      setState(([current]) => [(current + dir + count) % count, dir]);
    },
    [count],
  );

  useEffect(() => {
    if (paused || reduce || count < 2) return;
    const id = window.setInterval(() => {
      setState(([current]) => [(current + 1) % count, 1]);
    }, 7000);
    return () => window.clearInterval(id);
  }, [paused, reduce, count]);

  const active = testimonials[index];
  if (!active) return null;

  return (
    <section className="tst" id="testimonials">
      <span className="tst-blob tst-blob-a" aria-hidden="true" />
      <span className="tst-blob tst-blob-b" aria-hidden="true" />
      <span className="tst-blob tst-blob-c" aria-hidden="true" />

      <div className="vd-container">
        <div className="tst-head">
          <Reveal>
            <p className="vd-eyebrow">{copy.label}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="vd-h2 tst-title">
              {copy.title} <span className="vd-grad">{copy.highlight}</span>
            </h2>
          </Reveal>
        </div>

        <div className="tst-stage">
          <span className="tst-obj tst-obj-ring" aria-hidden="true">
            <Image
              src="/images/objects/ring.webp"
              alt=""
              width={200}
              height={200}
            />
          </span>
          <span className="tst-obj tst-obj-blob" aria-hidden="true">
            <Image
              src="/images/objects/blob.webp"
              alt=""
              width={260}
              height={260}
            />
          </span>
          <Reveal delay={0.12} y={34}>
            <div
              className="tst-quote"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              <div className="tst-quote-inner" aria-live="polite">
                <AnimatePresence mode="wait" initial={false} custom={direction}>
                  <motion.div
                    key={index}
                    className="tst-slide"
                    custom={direction}
                    initial={{ opacity: 0, x: direction * 36 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction * -36 }}
                    transition={{ duration: 0.45, ease: EASE }}
                  >
                    <div className="tst-stars">★★★★★</div>
                    <blockquote className="tst-quote-text">
                      &ldquo;{active.quote}&rdquo;
                    </blockquote>
                    <div className="tst-author">
                      <Image
                        src={active.photo}
                        alt=""
                        width={52}
                        height={52}
                        className="tst-author-photo"
                      />
                      <div>
                        <b>{active.name}</b>
                        <span>{active.role}</span>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="tst-controls">
          <motion.button
            type="button"
            className="tst-nav"
            aria-label="Previous testimonial"
            onClick={() => paginate(-1)}
            whileHover={reduce ? undefined : { y: -2 }}
            whileTap={reduce ? undefined : { scale: 0.94 }}
          >
            <ArrowLeft width={17} height={17} />
          </motion.button>
          <motion.button
            type="button"
            className="tst-nav tst-nav-next"
            aria-label="Next testimonial"
            onClick={() => paginate(1)}
            whileHover={reduce ? undefined : { y: -2 }}
            whileTap={reduce ? undefined : { scale: 0.94 }}
          >
            <ArrowRight width={17} height={17} />
          </motion.button>
          <div className="tst-dots" role="tablist" aria-label="Testimonials">
            {testimonials.map((item, i) => (
              <button
                key={item.name}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Show testimonial from ${item.name}`}
                className={`tst-dot ${i === index ? "is-on" : ""}`}
                onClick={() =>
                  setState(([current]) => [i, i >= current ? 1 : -1])
                }
              />
            ))}
          </div>
        </div>

        <div className="tst-more">
          {testimonials.slice(1).map((item, i) => (
            <Reveal key={item.name} delay={i * 0.08} className="tst-more-cell">
              <article className="tst-mini">
                <div className="tst-mini-stars">★★★★★</div>
                <blockquote>&ldquo;{item.quote}&rdquo;</blockquote>
                <div className="tst-mini-author">
                  <Image
                    src={item.photo}
                    alt=""
                    width={44}
                    height={44}
                    className="tst-mini-photo"
                  />
                  <div>
                    <b>{item.name}</b>
                    <span>{item.role}</span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
