"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import type { KeyboardEvent, PointerEvent } from "react";
import { useCallback, useRef, useState } from "react";
import type { Copies } from "@/lib/copy";
import type { Service } from "@/lib/services";
import { useMediaQuery } from "@/lib/use-media-query";
import { ArrowRight, CheckIcon, ChevronLeft, ChevronRight } from "./icons";
import { Reveal } from "./reveal";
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
      : {
          x: offset * 40,
          y: 40,
          rotate: 0,
          opacity: 0,
          zIndex: 1,
          variant: "hidden",
        };
  }
  if (offset === 0)
    return { x: 0, y: 0, rotate: 0, opacity: 1, zIndex: 10, variant: "active" };
  if (offset === -1)
    return {
      x: -416,
      y: 30,
      rotate: -7,
      opacity: 0.95,
      zIndex: 5,
      variant: "near",
    };
  if (offset === 1)
    return {
      x: 416,
      y: 30,
      rotate: 7,
      opacity: 0.95,
      zIndex: 5,
      variant: "near",
    };
  if (offset === -2)
    return {
      x: -600,
      y: 64,
      rotate: -15,
      opacity: 0.85,
      zIndex: 3,
      variant: "far",
    };
  if (offset === 2)
    return {
      x: 600,
      y: 64,
      rotate: 15,
      opacity: 0.85,
      zIndex: 3,
      variant: "far",
    };
  return {
    x: offset < 0 ? -960 : 960,
    y: 120,
    rotate: offset < 0 ? -18 : 18,
    opacity: 0,
    zIndex: 1,
    variant: "hidden",
  };
}

type Copy = Copies["home"]["services"];

export function ServicesCarousel({
  services,
  copy,
}: {
  services: Service[];
  copy: Copy;
}) {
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

  const transition = reduce ? { duration: 0 } : { duration: 0.72, ease: EASE };

  return (
    <section className="svc" id="services">
      <div className="vd-container">
        <div className="svc-head">
          <Reveal>
            <p className="vd-eyebrow">{copy.label}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="vd-h2">
              {copy.title}
              <br />
              <span className="vd-grad">{copy.highlight}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="vd-body svc-sub">{copy.side}</p>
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

                <Image
                  src={`/images/services/${service.theme}.webp`}
                  alt=""
                  width={260}
                  height={260}
                  className="svc-art"
                  draggable={false}
                />

                {isActive ? (
                  <FocusContent service={service} copy={copy} />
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
          <ChevronLeft width={42} height={42} />
        </motion.button>
        <motion.button
          type="button"
          className="svc-nav svc-nav-next"
          aria-label="Next service"
          onClick={() => go(1)}
          whileHover={reduce ? undefined : { scale: 1.08 }}
          whileTap={reduce ? undefined : { scale: 0.92 }}
        >
          <ChevronRight width={42} height={42} />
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
        <p className="svc-hint">{copy.hint}</p>
      </div>
    </section>
  );
}

function FocusContent({ service, copy }: { service: Service; copy: Copy }) {
  return (
    <div className="svc-focus">
      <span className="svc-label">SERVICE {service.num} / 07</span>
      <h3 className="svc-name">{service.name}</h3>
      <p className="svc-outcome">{service.outcome}</p>
      <p className="svc-desc">{service.description}</p>

      <p className="svc-included-label">{copy.includedLabel}</p>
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
        <Link className="svc-explore" href={service.href ?? "/contact"}>
          {copy.button}
          <span className="svc-explore-arrow">
            <ArrowRight width={14} height={14} />
          </span>
        </Link>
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
        <ArrowRight width={15} height={15} />
      </span>
    </div>
  );
}
