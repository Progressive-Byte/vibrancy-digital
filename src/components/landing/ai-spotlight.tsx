"use client";

import { motion, useReducedMotion, useSpring } from "framer-motion";
import Image from "next/image";
import type { MouseEvent } from "react";
import { Fragment, useRef } from "react";
import type { Copies } from "@/lib/copy";
import { siteConfig } from "@/lib/site";
import { AnimatedCounter } from "./animated-counter";
import { ArrowRight, CheckIcon } from "./icons";
import { Reveal, fadeUpItem, staggerContainer } from "./reveal";
import "./ai-spotlight.css";

const EASE = [0.22, 1, 0.36, 1] as const;

export function AiSpotlight({ copy }: { copy: Copies["home"]["ai"] }) {
  // The brand is picked out wherever the answer names it.
  const answer = copy.answer.split(siteConfig.name);
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const rotateX = useSpring(0, { stiffness: 180, damping: 20 });
  const rotateY = useSpring(0, { stiffness: 180, damping: 20 });

  function handleMove(event: MouseEvent<HTMLDivElement>) {
    if (reduce || !panelRef.current) return;
    const rect = panelRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 2.4);
    rotateX.set(-py * 2.4);
  }

  function handleLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <section className="ai" id="ai">
      <div className="vd-container">
        <Reveal y={36}>
          <motion.div
            ref={panelRef}
            className="ai-panel"
            style={
              reduce
                ? undefined
                : {
                    rotateX,
                    rotateY,
                    transformPerspective: 1500,
                    transformStyle: "preserve-3d",
                  }
            }
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
          >
            <div className="ai-amb ai-amb-a" aria-hidden="true" />
            <div className="ai-amb ai-amb-b" aria-hidden="true" />
            <div className="ai-amb ai-amb-c" aria-hidden="true" />
            <div className="ai-flutes" aria-hidden="true" />
            <div className="ai-bubble" aria-hidden="true">
              <Image
                src="/images/objects/bubble.webp"
                alt=""
                width={200}
                height={200}
              />
            </div>

            <div className="ai-copy">
              <motion.p
                className="vd-eyebrow"
                variants={fadeUpItem}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-60px" }}
              >
                {copy.label}
              </motion.p>
              <motion.h2
                className="vd-h2 ai-title"
                variants={fadeUpItem}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-60px" }}
              >
                {copy.title}
                <br />
                {copy.titleEnd}{" "}
                <span className="vd-grad">{copy.highlight}</span>
              </motion.h2>
              <motion.p
                className="vd-body ai-body"
                variants={fadeUpItem}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-60px" }}
              >
                {copy.body}
              </motion.p>

              <motion.ul
                className="ai-checks"
                variants={staggerContainer}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-60px" }}
              >
                {copy.checklist.map((item) => (
                  <motion.li key={item} variants={fadeUpItem}>
                    <span className="ai-check">
                      <CheckIcon width={12} height={12} />
                    </span>
                    {item}
                  </motion.li>
                ))}
              </motion.ul>

              <motion.div
                variants={fadeUpItem}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-60px" }}
              >
                <a className="ai-cta" href="#contact">
                  {copy.button}
                  <span className="ai-cta-arrow">
                    <ArrowRight width={18} height={18} />
                  </span>
                </a>
              </motion.div>
            </div>

            <div className="ai-visual" aria-hidden="true">
              <motion.div
                className="ai-chat ai-chat-prompt"
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
              >
                <span className="ai-avatar">
                  <Image
                    src="/images/people/screen-shot.png"
                    alt=""
                    width={32}
                    height={32}
                  />
                </span>
                <p>{copy.prompt}</p>
              </motion.div>

              <motion.div
                className="ai-chat ai-chat-answer"
                initial={{ opacity: 0, y: 28, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.75, delay: 0.3, ease: EASE }}
              >
                <div className="ai-chat-head">
                  <span className="ai-orb" />
                  <b>{copy.answerTitle}</b>
                </div>
                <p>
                  {answer.map((part, index) => (
                    <Fragment key={index}>
                      {index > 0 && (
                        <span className="ai-mention">{siteConfig.name}</span>
                      )}
                      {part}
                    </Fragment>
                  ))}
                </p>
                <motion.div
                  className="ai-sources"
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                >
                  {copy.sources.map((source) => (
                    <motion.span key={source} variants={fadeUpItem}>
                      {source}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>

              <motion.div
                className="ai-metric"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: 0.45, ease: EASE }}
              >
                <span className="ai-metric-label">{copy.metricLabel}</span>
                <div className="ai-metric-value">
                  {copy.metricFrom}% →{" "}
                  <AnimatedCounter
                    value={copy.metricTo}
                    suffix="%"
                    duration={1.8}
                  />
                </div>
                <span className="ai-metric-note">{copy.metricNote}</span>
              </motion.div>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
