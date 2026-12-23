"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { KeyboardEvent, PointerEvent } from "react";
import { useCallback, useRef, useState } from "react";
import { services, type Service } from "@/lib/services";
import { useMediaQuery } from "@/lib/use-media-query";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckIcon } from "./icons";
import { Reveal } from "./reveal";
import { ServiceArt } from "./service-art";
import "./services.css";

const EASE = [0.22, 1, 0.36, 1] as const;

type Pose = {
  x: number;
  y: number;
  rotate: number;
  opacity: number;
  zIndex: number;
  variant: "active" | "near" | "far" | "hidden";
};

function offsetOf(index: number, active: number, count: number) {
  let diff = index - active;
  if (diff > count / 2) diff -= count;
  if (diff < -count / 2) diff += count;
  return diff;
}

function poseFor(offset: number, mobile: boolean): Pose {
  if (mobile) {
    return offset === 0
      ? { x: 0, y: 0, rotate: 0, opacity: 1, zIndex: 10, variant: "active" }
      : { x: offset * 40, y: 40, rotate: 0, opacity: 0, zIndex: 1, variant: "hidden" };
  }
  if (offset === 0)
    return { x: 0, y: 0, rotate: 0, opacity: 1, zIndex: 10, variant: "active" };
  if (offset === -1)
    return { x: -418, y: 98, rotate: -6, opacity: 0.96, zIndex: 5, variant: "near" };
  if (offset === 1)
    return { x: 418, y: 98, rotate: 5, opacity: 0.96, zIndex: 5, variant: "near" };
  if (offset === -2)
    return { x: -690, y: 150, rotate: -11, opacity: 0.58, zIndex: 3, variant: "far" };
  if (offset === 2)
    return { x: 690, y: 150, rotate: 10, opacity: 0.58, zIndex: 3, variant: "far" };
  return {
    x: offset < 0 ? -960 : 960,
    y: 180,
    rotate: offset < 0 ? -14 : 14,
    opacity: 0,
    zIndex: 1,
    variant: "hidden",
  };
}

export function ServicesCarousel() {
  const [active, setActive] = useState(1);
  const mobile = useMediaQuery("(max-width: 900px)");
  const reduce = useReducedMotion();
  const drag = useRef<{ startX: number; moved: boolean } | null>(null);
  const count = services.length;

  const go = useCallback(
    (direction: number) => {
      setActive((prev) => (prev + direction + count) % count);
    },
    [count],
  );

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if ((event.target as HTMLElement).closest("a,button")) return;
    drag.current = { startX: event.clientX, moved: false };
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!drag.current) return;
    if (Math.abs(event.clientX - drag.current.startX) > 12) {
      drag.current.moved = true;
    }
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    const current = drag.current;
    drag.current = null;
    if (!current) return;
    const dx = event.clientX - current.startX;
    if (Math.abs(dx) > 48) go(dx > 0 ? -1 : 1);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1);
    }
  }

  const transition = reduce
    ? { duration: 0 }
    : { duration: 0.72, ease: EASE };

  return (
    <section className="svc" id="services">
      <div className="vd-container">
        <div className="svc-head">
          <Reveal>
            <p className="vd-eyebrow">(02) SERVICES</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="vd-h2">
              Seven ways we grow
              <br />
              <span className="vd-grad">your product.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="vd-body svc-sub">
              Pick a service to see what&rsquo;s included — or run the full
              engine. Every engagement starts with strategy and ends with
              numbers you can take to your board.
            </p>
          </Reveal>
        </div>
      </div>

      <div
        className="svc-viewport"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          drag.current = null;
        }}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="region"
        aria-label="Services carousel"
      >
        <div className="svc-stage">
          <div className="svc-floor" aria-hidden="true" />

          {services.map((service, index) => {
            const offset = offsetOf(index, active, count);
            const pose = poseFor(offset, mobile);
            const isActive = offset === 0;
            return (
              <motion.article
                key={service.num}
                className={`svc-card svc-theme-${service.theme} ${
                  isActive
                    ? "is-active"
                    : pose.variant === "far"
                      ? "is-far"
                      : "is-compact"
                } ${pose.variant === "hidden" ? "is-hidden" : ""}`}
                aria-hidden={!isActive}
                initial={false}
                animate={{
                  x: pose.x,
                  y: pose.y,
                  rotate: pose.rotate,
                  opacity: pose.opacity,
                }}
                transition={transition}
                style={{ zIndex: pose.zIndex }}
                onClick={() => {
                  if (!isActive && !(drag.current && drag.current.moved)) {
                    setActive(index);
                  }
                }}
              >
                <div className="svc-card-bg" aria-hidden="true">
                  <span className="svc-blob svc-blob-a" />
                  <span className="svc-blob svc-blob-b" />
                  <span className="svc-grain" />
                  <span className="svc-sheen" />
                </div>

                <ServiceArt icon={service.icon} theme={service.theme} />

                {isActive ? (
                  <FocusContent service={service} />
                ) : (
                  <CompactContent service={service} />
                )}
              </motion.article>
            );
          })}
        </div>

        <motion.button
          type="button"
          className="svc-nav svc-nav-prev"
          aria-label="Previous service"
          onClick={() => go(-1)}
          whileHover={reduce ? undefined : { scale: 1.08 }}
          whileTap={reduce ? undefined : { scale: 0.92 }}
        >
          <ArrowLeft width={18} height={18} />
        </motion.button>
        <motion.button
          type="button"
          className="svc-nav svc-nav-next"
          aria-label="Next service"
          onClick={() => go(1)}
          whileHover={reduce ? undefined : { scale: 1.08 }}
          whileTap={reduce ? undefined : { scale: 0.92 }}
        >
          <ArrowRight width={18} height={18} />
        </motion.button>
      </div>

      <div className="svc-controls">
        <div className="svc-counter" aria-live="polite">
          <div className="svc-count">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={services[active].num}
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -14, opacity: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="svc-count-current"
              >
                {services[active].num}
              </motion.span>
            </AnimatePresence>
            <span className="svc-count-total">/ 07</span>
          </div>
          <div className="svc-dots">
            {services.map((service, index) => (
              <button
                key={service.num}
                type="button"
                className={`svc-dot ${index === active ? "is-on" : ""}`}
                aria-label={`Show ${service.name}`}
                aria-current={index === active}
                onClick={() => setActive(index)}
              />
            ))}
          </div>
        </div>
        <p className="svc-hint">
          Drag, swipe or use the arrows to explore all seven services
        </p>
      </div>
    </section>
  );
}

function FocusContent({ service }: { service: Service }) {
  return (
    <div className="svc-focus">
      <span className="svc-label">
        SERVICE {service.num} / 07
      </span>
      <h3 className="svc-name">{service.name}</h3>
      <p className="svc-outcome">{service.outcome}</p>
      <p className="svc-desc">{service.description}</p>

      <p className="svc-included-label">WHAT&rsquo;S INCLUDED</p>
      <ul className="svc-checks">
        {service.included.map((item) => (
          <li key={item}>
            <span className="svc-check">
              <CheckIcon width={11} height={11} />
            </span>
            {item}
          </li>
        ))}
      </ul>

      <div className="svc-foot">
        <div className="svc-proof">
          <span className="svc-proof-value">{service.proof.value}</span>
          <span className="svc-proof-text">
            <b>{service.proof.label}</b>
            <em>{service.proof.note}</em>
          </span>
        </div>
        <a className="svc-explore" href="#contact">
          Explore this service
          <span className="svc-explore-arrow">
            <ArrowUpRight width={14} height={14} />
          </span>
        </a>
      </div>
    </div>
  );
}

function CompactContent({ service }: { service: Service }) {
  return (
    <div className="svc-compact">
      <span className="svc-pill">{service.stat}</span>
      <div className="svc-compact-num">{service.num}</div>
      <h3 className="svc-compact-name">{service.name}</h3>
      <p className="svc-compact-outcome">{service.outcome}</p>
      <span className="svc-compact-arrow">
        <ArrowUpRight width={15} height={15} />
      </span>
    </div>
  );
}
