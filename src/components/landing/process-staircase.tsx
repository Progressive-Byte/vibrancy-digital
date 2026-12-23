"use client";

import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useMediaQuery } from "@/lib/use-media-query";
import "./process.css";

const EASE = [0.22, 1, 0.36, 1] as const;

const STEPS = [
  {
    n: "01",
    time: "Week 1",
    title: "Growth audit",
    m: 1.0,
    line: "We find exactly where your growth is leaking.",
    num: "3",
    lbl: "quick wins to act on",
  },
  {
    n: "02",
    time: "Weeks 2–3",
    title: "Strategy & roadmap",
    m: 1.4,
    line: "A 90-day plan, agreed before we spend a dollar.",
    num: "90",
    lbl: "day roadmap",
  },
  {
    n: "03",
    time: "Week 4",
    title: "Launch",
    m: 2.2,
    line: "Campaigns go live on a dashboard you can watch.",
    num: "30",
    lbl: "days to live campaigns",
  },
  {
    n: "04",
    time: "Ongoing",
    title: "Optimize & scale",
    m: 4.2,
    line: "We double down on what wins, every week.",
    num: "4.2x",
    lbl: "avg. return on ad spend",
  },
];

const BY = 640;
const CX = [40, 232, 424, 616];
const CW = 180;
const H = [120, 190, 300, 470];
const LIFT = 26;
const PTS = [
  { x: -8, y: 520 },
  { x: 130, y: BY - H[0] - LIFT },
  { x: 322, y: BY - H[1] - LIFT },
  { x: 514, y: BY - H[2] - LIFT },
  { x: 706, y: BY - H[3] - LIFT },
  { x: 880, y: -90 },
];

function pathFrom(a: number, b: number) {
  let d = `M ${PTS[a].x} ${PTS[a].y}`;
  for (let i = a; i < b; i++) {
    const p0 = PTS[Math.max(i - 1, 0)];
    const p1 = PTS[i];
    const p2 = PTS[i + 1];
    const p3 = PTS[Math.min(i + 2, PTS.length - 1)];
    d += ` C ${(p1.x + (p2.x - p0.x) / 6).toFixed(1)} ${(
      p1.y +
      (p2.y - p0.y) / 6
    ).toFixed(1)} ${(p2.x - (p3.x - p1.x) / 6).toFixed(1)} ${(
      p2.y -
      (p3.y - p1.y) / 6
    ).toFixed(1)} ${p2.x} ${p2.y}`;
  }
  return d;
}

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  c: string;
  life: number;
  tw: number;
  glow: boolean;
  ra: number;
  ang: number;
  sp: number;
};

export function ProcessStaircase() {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const ambRef = useRef<HTMLDivElement>(null);
  const holdRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<SVGSVGElement>(null);
  const curveRef = useRef<SVGPathElement>(null);
  const pulseRef = useRef<SVGGElement>(null);
  const glowRef = useRef<SVGEllipseElement>(null);
  const sphereRef = useRef<SVGSVGElement>(null);
  const torusRef = useRef<SVGSVGElement>(null);
  const pillRef = useRef<SVGSVGElement>(null);

  const clipRefs = useRef<(SVGRectElement | null)[]>([]);
  const ghostRefs = useRef<(SVGRectElement | null)[]>([]);
  const deepRefs = useRef<(SVGRectElement | null)[]>([]);
  const multRefs = useRef<(SVGTextElement | null)[]>([]);
  const titleRefs = useRef<(SVGTextElement | null)[]>([]);
  const pointRefs = useRef<(SVGCircleElement | null)[]>([]);

  const renderRef = useRef<(t: number) => void>(() => {});
  const rawProgressRef = useRef(0);
  const disabledRef = useRef(false);

  const [step, setStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.5,
  });
  const tMotion = useTransform(smooth, [0, 0.8, 1], [0, 3.6, 3.6]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    rawProgressRef.current = v;
  });
  useMotionValueEvent(tMotion, "change", (v) => {
    if (!disabledRef.current) renderRef.current(v);
  });

  const mobile = useMediaQuery("(max-width: 1000px)");
  const reduce = useReducedMotion();
  const disabled = mobile || !!reduce;

  useEffect(() => {
    disabledRef.current = disabled;
  }, [disabled]);

  useEffect(() => {
    const stickyNode = stickyRef.current;
    const canvasNode = canvasRef.current;
    const chartNode = chartRef.current;
    const curveNode = curveRef.current;
    if (!stickyNode || !canvasNode || !chartNode || !curveNode) return;
    const sticky: HTMLDivElement = stickyNode;
    const canvas: HTMLCanvasElement = canvasNode;
    const chart: SVGSVGElement = chartNode;
    const curve: SVGPathElement = curveNode;

    const NS = "http://www.w3.org/2000/svg";
    const reduceNow = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const disabledNow =
      reduceNow || window.matchMedia("(max-width: 1000px)").matches || disabled;

    /* ---------- measure curve ---------- */
    const total = curve.getTotalLength();
    const LEN: number[] = [0];
    const tmp = document.createElementNS(NS, "path");
    for (let i = 1; i <= 5; i++) {
      tmp.setAttribute("d", pathFrom(0, i));
      chart.appendChild(tmp);
      LEN.push(tmp.getTotalLength());
    }
    chart.removeChild(tmp);
    curve.style.strokeDasharray = `${total} ${total}`;

    /* ---------- dust canvas ---------- */
    const ctx = canvas.getContext("2d");
    const particles: Particle[] = [];
    const DPR = Math.min(2, window.devicePixelRatio || 1);
    let raf = 0;
    let visible = true;
    const sprites: Record<string, HTMLCanvasElement> = {};

    function sizeCanvas() {
      const r = sticky!.getBoundingClientRect();
      canvas!.width = Math.max(1, r.width * DPR);
      canvas!.height = Math.max(1, r.height * DPR);
    }

    const OBJS = [
      {
        el: sphereRef.current,
        cols: ["#2F5BFF", "#6E9BFF", "#9FC0FF", "#ffffff", "#1E3BFF"],
        n: 200,
      },
      {
        el: torusRef.current,
        cols: ["#8CD3FF", "#2F5BFF", "#C9D8FF", "#ffffff"],
        n: 150,
      },
      {
        el: pillRef.current,
        cols: ["#8B7CFF", "#B7B2FF", "#DCD8FF", "#ffffff"],
        n: 80,
      },
    ];

    function sprite(color: string) {
      if (sprites[color]) return sprites[color];
      const cv = document.createElement("canvas");
      cv.width = cv.height = 64;
      const g = cv.getContext("2d");
      if (g) {
        const rg = g.createRadialGradient(32, 32, 0, 32, 32, 32);
        rg.addColorStop(0, color);
        rg.addColorStop(0.25, color);
        rg.addColorStop(1, "rgba(255,255,255,0)");
        g.fillStyle = rg;
        g.fillRect(0, 0, 64, 64);
      }
      sprites[color] = cv;
      return cv;
    }

    function tickDust() {
      if (!visible || !ctx) {
        raf = 0;
        return;
      }
      const W = canvas!.width / DPR;
      const Hh = canvas!.height / DPR;
      ctx.clearRect(0, 0, canvas!.width, canvas!.height);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.life++;
        p.vx *= 0.955;
        p.vy *= 0.955;
        p.ang += (Math.random() - 0.5) * 0.08;
        const drift = Math.min(1, p.life / 90) * p.sp;
        p.x += p.vx + Math.cos(p.ang) * drift;
        p.y += p.vy + Math.sin(p.ang) * drift - 0.05 * Math.min(1, p.life / 90);
        if (p.x < -12) p.x = W + 12;
        else if (p.x > W + 12) p.x = -12;
        if (p.y < -12) p.y = Hh + 12;
        else if (p.y > Hh + 12) p.y = -12;
        const settle = Math.min(1, p.life / 140);
        const a =
          (p.life < 8 ? p.life / 8 : 1) *
          (1 - settle + settle * p.ra) *
          (0.72 + 0.28 * Math.sin(p.life * 0.045 + p.tw));
        const r = p.r * (1 - 0.3 * settle);
        ctx.globalAlpha = a;
        if (p.glow) {
          const d = r * 7;
          ctx.drawImage(
            sprite(p.c),
            (p.x - d / 2) * DPR,
            (p.y - d / 2) * DPR,
            d * DPR,
            d * DPR,
          );
        } else {
          ctx.fillStyle = p.c;
          ctx.beginPath();
          ctx.arc(p.x * DPR, p.y * DPR, r * DPR, 0, 6.283);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      raf = particles.length ? requestAnimationFrame(tickDust) : 0;
    }

    function burst() {
      if (!ctx) return;
      particles.length = 0;
      const hostRect = sticky!.getBoundingClientRect();
      for (const o of OBJS) {
        if (!o.el) continue;
        if (getComputedStyle(o.el).display === "none") continue;
        const r = o.el.getBoundingClientRect();
        const cx = r.left - hostRect.left + r.width / 2;
        const cy = r.top - hostRect.top + r.height / 2;
        const rad = r.width * 0.4;
        o.el.classList.add("st-gone");
        if (reduceNow) continue;
        for (let k = 0; k < o.n; k++) {
          const a = Math.random() * Math.PI * 2;
          const d = Math.sqrt(Math.random()) * rad;
          const sp = 2 + Math.random() * 9;
          particles.push({
            x: cx + Math.cos(a) * d,
            y: cy + Math.sin(a) * d,
            vx:
              Math.cos(a) * sp * (0.6 + Math.random() * 0.8) +
              (Math.random() - 0.5) * 2,
            vy: Math.sin(a) * sp * (0.6 + Math.random() * 0.8) - Math.random() * 1.5,
            r: 0.9 + Math.random() * 3.2,
            c: o.cols[Math.floor(Math.random() * o.cols.length)],
            life: 0,
            tw: Math.random() * 6.28,
            glow: Math.random() < 0.3,
            ra: 0.35 + Math.random() * 0.6,
            ang: Math.random() * 6.28,
            sp: 0.08 + Math.random() * 0.22,
          });
        }
      }
      if (!raf) raf = requestAnimationFrame(tickDust);
    }

    function restore() {
      particles.length = 0;
      if (ctx) ctx.clearRect(0, 0, canvas!.width, canvas!.height);
      for (const o of OBJS) o.el?.classList.remove("st-gone");
    }

    sizeCanvas();
    let io: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver((entries) => {
        visible = entries[0].isIntersecting;
        if (visible && particles.length && !raf) {
          raf = requestAnimationFrame(tickDust);
        }
      });
      io.observe(sticky);
    }

    /* ---------- render at scroll position ---------- */
    let cur = -2;

    function render(t: number) {
      for (let k = 0; k < 4; k++) {
        const g =
          k === 0 ? 1 : Math.max(0, Math.min(1, (t - (k - 1)) / 0.65));
        const e = easeOut(g);
        const h = H[k] * e;
        const cr = clipRefs.current[k];
        if (cr) {
          cr.setAttribute("y", String(BY - h));
          cr.setAttribute("height", String(h));
        }
        const ghost = ghostRefs.current[k];
        if (ghost) ghost.style.opacity = String(1 - g);
        const mult = multRefs.current[k];
        if (mult) {
          mult.textContent =
            lerp(k === 0 ? 1 : STEPS[k - 1].m, STEPS[k].m, e).toFixed(1) + "x";
          mult.style.opacity = h > 90 ? "1" : "0";
        }
        const tit = titleRefs.current[k];
        if (tit) tit.style.opacity = h > 70 ? "1" : "0";
      }

      let lenTo: number;
      if (t <= 3) {
        const s = t + 1;
        const b = Math.floor(s);
        const f = s - b;
        lenTo = b >= 4 ? LEN[4] : lerp(LEN[b], LEN[b + 1], easeOut(f));
      } else {
        lenTo = lerp(LEN[4], LEN[5], easeOut(Math.min(1, (t - 3) / 0.5)));
      }
      curve.style.strokeDashoffset = String(total - lenTo);

      const reached = Math.min(4, Math.floor(t + 1.001));
      for (let k = 0; k < 4; k++) {
        const p = pointRefs.current[k];
        if (p) p.style.opacity = k + 1 < reached ? "1" : "0";
      }
      const tip = curve.getPointAtLength(Math.min(lenTo, LEN[4]));
      pulseRef.current?.setAttribute("transform", `translate(${tip.x},${tip.y})`);

      const nextStep = t > 3.3 ? 4 : Math.min(3, Math.floor(t + 0.5));
      const a = Math.min(nextStep, 3);
      if (nextStep !== cur) {
        const prev = cur;
        const first = cur === -2;
        cur = nextStep;
        setStep(nextStep);
        if (nextStep === 4 && prev !== 4 && !first) burst();
        else if (nextStep !== 4 && prev === 4) restore();

        for (let k = 0; k < 4; k++) {
          const act = k === a && nextStep < 4;
          const fin = nextStep === 4 && k === 3;
          const highlighted = act || fin;
          const deep = deepRefs.current[k];
          if (deep) deep.style.opacity = highlighted ? "1" : "0";
          const mult = multRefs.current[k];
          if (mult) {
            mult.style.fill = highlighted ? "#ffffff" : "var(--ink-2)";
            mult.style.fontSize = highlighted ? (H[k] > 150 ? "40px" : "30px") : "18px";
          }
          const tit = titleRefs.current[k];
          if (tit) tit.style.fill = highlighted ? "#ffffff" : "var(--ink-3)";
        }
      }

      const gl = glowRef.current;
      if (gl) {
        gl.setAttribute("cx", String(CX[a] + CW / 2));
        gl.setAttribute("cy", String(BY - H[a] - 30));
      }
      if (ambRef.current) {
        ambRef.current.style.transform = `translateX(${(a - 1.5) * 110}px)`;
      }
      cueRef.current?.classList.toggle("st-hide", t > 0.2);
      const prog = rawProgressRef.current;
      holdRef.current?.classList.toggle("st-show", prog > 0.86 && prog < 0.995 && !disabledNow);

      if (sphereRef.current) {
        sphereRef.current.style.transform = `translate(${-t * 6}px,${t * 10}px) rotate(${t * 14}deg)`;
      }
      if (torusRef.current) {
        torusRef.current.style.transform = `translate(${t * 8}px,${-t * 14}px) rotate(${-t * 22}deg)`;
      }
      if (pillRef.current) {
        pillRef.current.style.transform = `translate(${-t * 10}px,${-t * 6}px) rotate(${t * 30}deg)`;
      }
    }

    renderRef.current = render;

    if (disabledNow) {
      rawProgressRef.current = 1;
      render(3.6);
    } else {
      render(tMotion.get());
    }

    window.addEventListener("resize", sizeCanvas);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      io?.disconnect();
      window.removeEventListener("resize", sizeCanvas);
      renderRef.current = () => {};
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [disabled]);

  return (
    <section ref={sectionRef} className="st-outer" id="process" aria-label="How we work">
      <div ref={stickyRef} className="st-sticky">
        <div ref={ambRef} className="st-amb st-amb-a" aria-hidden="true" />
        <div className="st-amb st-amb-b" aria-hidden="true" />

        <div className="st-stage">
          <div className="st-head">
            <span className="vd-eyebrow">(06) HOW WE WORK</span>
            <h2>
              From first call to{" "}
              <span className="st-grad">compounding growth.</span>
            </h2>
          </div>

          <div className="st-left">
            <div className="st-objs" aria-hidden="true">
              <svg ref={torusRef} className="st-obj st-torus" viewBox="0 0 200 200">
                <defs>
                  <linearGradient id="st-tA" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#E4ECFF" />
                    <stop offset="0.3" stopColor="#7FA6FF" />
                    <stop offset="0.55" stopColor="#1733E6" />
                    <stop offset="0.75" stopColor="#8CD3FF" />
                    <stop offset="1" stopColor="#F2F6FF" />
                  </linearGradient>
                  <linearGradient id="st-tB" x1="1" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#C9D8FF" />
                    <stop offset="0.45" stopColor="#2F5BFF" />
                    <stop offset="1" stopColor="#B7B2FF" />
                  </linearGradient>
                </defs>
                <ellipse
                  cx="100"
                  cy="100"
                  rx="68"
                  ry="68"
                  fill="none"
                  stroke="url(#st-tA)"
                  strokeWidth="34"
                />
                <ellipse
                  cx="100"
                  cy="100"
                  rx="68"
                  ry="68"
                  fill="none"
                  stroke="url(#st-tB)"
                  strokeWidth="34"
                  opacity="0.45"
                  transform="rotate(60 100 100)"
                />
                <path
                  d="M52 66 A62 62 0 0 1 128 42"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="5"
                  strokeLinecap="round"
                  opacity="0.85"
                />
                <path
                  d="M150 132 A62 62 0 0 1 96 164"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="3"
                  strokeLinecap="round"
                  opacity="0.5"
                />
              </svg>
              <svg ref={sphereRef} className="st-obj st-sphere" viewBox="0 0 200 200">
                <defs>
                  <radialGradient id="st-sph" cx="0.34" cy="0.3" r="0.78">
                    <stop offset="0" stopColor="#EAF1FF" />
                    <stop offset="0.28" stopColor="#8FB2FF" />
                    <stop offset="0.62" stopColor="#2F5BFF" />
                    <stop offset="1" stopColor="#0B1B8F" />
                  </radialGradient>
                  <radialGradient id="st-rim" cx="0.5" cy="0.5" r="0.5">
                    <stop offset="0.78" stopColor="#8CD3FF" stopOpacity="0" />
                    <stop offset="1" stopColor="#9FE0FF" stopOpacity="0.9" />
                  </radialGradient>
                  <filter id="st-soft">
                    <feGaussianBlur stdDeviation="4" />
                  </filter>
                </defs>
                <circle cx="100" cy="100" r="94" fill="url(#st-sph)" />
                <circle cx="100" cy="100" r="94" fill="url(#st-rim)" />
                <ellipse
                  cx="72"
                  cy="58"
                  rx="34"
                  ry="17"
                  fill="#fff"
                  opacity="0.8"
                  transform="rotate(-32 72 58)"
                  filter="url(#st-soft)"
                />
                <ellipse
                  cx="136"
                  cy="150"
                  rx="26"
                  ry="8"
                  fill="#B7B2FF"
                  opacity="0.55"
                  transform="rotate(-38 136 150)"
                  filter="url(#st-soft)"
                />
              </svg>
              <svg ref={pillRef} className="st-obj st-pill" viewBox="0 0 100 100">
                <defs>
                  <linearGradient id="st-pl" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#DCD8FF" />
                    <stop offset="0.5" stopColor="#8B7CFF" />
                    <stop offset="1" stopColor="#3B2FC9" />
                  </linearGradient>
                </defs>
                <rect
                  x="22"
                  y="8"
                  width="56"
                  height="84"
                  rx="28"
                  fill="url(#st-pl)"
                  transform="rotate(38 50 50)"
                />
                <rect
                  x="34"
                  y="18"
                  width="10"
                  height="40"
                  rx="5"
                  fill="#fff"
                  opacity="0.6"
                  transform="rotate(38 50 50)"
                />
              </svg>
            </div>

            <article
              className={`st-panel ${step === 4 ? "is-end" : ""}`}
              aria-live="polite"
            >
              <div className="st-fg" aria-hidden="true">
                <i className="st-blob st-b1" />
                <i className="st-blob st-b2" />
                <i className="st-blob st-b3" />
                <i className="st-blob st-b4" />
                <div className="st-flutes">
                  {Array.from({ length: 14 }).map((_, i) => (
                    <i key={i} />
                  ))}
                </div>
                <div className="st-gr" />
                <div className="st-shade" />
                <div className="st-edge" />
              </div>

              <div className="st-meta">
                <span className="st-step st-mono">
                  {step === 4 ? (
                    <>
                      <b>All 4 steps</b> · Your turn
                    </>
                  ) : (
                    <>
                      <b>Step {STEPS[step].n}</b> · {STEPS[step].time}
                    </>
                  )}
                </span>
                <span className="st-dots" aria-hidden="true">
                  {STEPS.map((_, k) => (
                    <i
                      key={k}
                      className={step >= 4 || k < step ? "done" : k === step ? "on" : ""}
                    />
                  ))}
                </span>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                {step === 4 ? (
                  <motion.div
                    key="end"
                    className="st-state"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: EASE }}
                  >
                    <h3>Step one is on us.</h3>
                    <p className="st-line">
                      A free growth audit with your three quickest wins.
                    </p>
                    <a className="st-btn" href="#contact">
                      Get your free audit <i>→</i>
                    </a>
                    <p className="st-fine">
                      Delivered in 48 hours · No obligation
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key={step}
                    className="st-state"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: EASE }}
                  >
                    <h3>{STEPS[step].title}</h3>
                    <p className="st-line">{STEPS[step].line}</p>
                    <div className="st-stat">
                      <b>{STEPS[step].num}</b>
                      <span>{STEPS[step].lbl}</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </article>

            <div ref={cueRef} className="st-cue">
              <span className="st-mouse" />
              Scroll to build the staircase
            </div>
          </div>

          <div className="st-chart">
            <svg
              ref={chartRef}
              viewBox="0 0 900 720"
              preserveAspectRatio="xMidYMax meet"
              role="img"
              aria-label="Growth chart: four steps rising 1.0x, 1.4x, 2.2x and 4.2x"
            >
              <defs>
                <linearGradient id="st-deep" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#4F8BFF" />
                  <stop offset="0.45" stopColor="#1E3BFF" />
                  <stop offset="1" stopColor="#0B1E9E" />
                </linearGradient>
                <linearGradient id="st-done" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#D4DEFF" />
                  <stop offset="1" stopColor="#EDF1FC" />
                </linearGradient>
                <linearGradient id="st-curveG" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#8CD3FF" stopOpacity="0.5" />
                  <stop offset="1" stopColor="#2F5BFF" />
                </linearGradient>
                <filter
                  id="st-grain"
                  x="0"
                  y="0"
                  width="100%"
                  height="100%"
                >
                  <feTurbulence
                    type="fractalNoise"
                    baseFrequency="0.9"
                    numOctaves="2"
                    stitchTiles="stitch"
                    result="n"
                  />
                  <feColorMatrix type="saturate" values="0" in="n" result="g" />
                  <feComponentTransfer in="g" result="ga">
                    <feFuncA type="table" tableValues="0 0.22" />
                  </feComponentTransfer>
                  <feComposite in="ga" in2="SourceGraphic" operator="in" result="gc" />
                  <feBlend in="SourceGraphic" in2="gc" mode="screen" />
                </filter>
                <filter
                  id="st-glow"
                  x="-50%"
                  y="-50%"
                  width="200%"
                  height="200%"
                >
                  <feGaussianBlur stdDeviation="36" />
                </filter>
                <filter
                  id="st-lineShadow"
                  x="-10%"
                  y="-10%"
                  width="120%"
                  height="140%"
                >
                  <feDropShadow
                    dx="0"
                    dy="6"
                    stdDeviation="7"
                    floodColor="#2F5BFF"
                    floodOpacity="0.3"
                  />
                </filter>
                {STEPS.map((_, i) => (
                  <clipPath key={i} id={`st-clip-${i}`}>
                    <rect
                      ref={(el) => {
                        clipRefs.current[i] = el;
                      }}
                      x={CX[i]}
                      y={BY}
                      width={CW}
                      height={0}
                      rx={22}
                    />
                  </clipPath>
                ))}
              </defs>

              <line
                x1={0}
                x2={830}
                y1={BY}
                y2={BY}
                stroke="#0A1230"
                strokeOpacity={0.12}
                strokeWidth={1.5}
              />
              <ellipse
                ref={glowRef}
                cx={130}
                cy={560}
                rx={140}
                ry={120}
                fill="#2F5BFF"
                opacity={0.16}
                filter="url(#st-glow)"
              />

              <g>
                {STEPS.map((s, i) => (
                  <g key={s.n}>
                    <rect
                      ref={(el) => {
                        ghostRefs.current[i] = el;
                      }}
                      x={CX[i] + 0.5}
                      y={BY - H[i] + 0.5}
                      width={CW - 1}
                      height={H[i] - 1}
                      rx={22}
                      fill="none"
                      stroke="#0A1230"
                      strokeOpacity={0.13}
                      strokeDasharray="6 7"
                    />
                    <g clipPath={`url(#st-clip-${i})`}>
                      <rect
                        x={CX[i]}
                        y={BY - H[i]}
                        width={CW}
                        height={H[i] + 24}
                        fill="url(#st-done)"
                      />
                      <rect
                        ref={(el) => {
                          deepRefs.current[i] = el;
                        }}
                        x={CX[i]}
                        y={BY - H[i]}
                        width={CW}
                        height={H[i] + 24}
                        fill="url(#st-deep)"
                        filter="url(#st-grain)"
                        opacity={0}
                        style={{ transition: "opacity .6s" }}
                      />
                      <text
                        ref={(el) => {
                          multRefs.current[i] = el;
                        }}
                        x={CX[i] + CW - 20}
                        y={BY - H[i] + 46}
                        textAnchor="end"
                        className="st-mult"
                      >
                        {s.m.toFixed(1)}x
                      </text>
                      <text
                        ref={(el) => {
                          titleRefs.current[i] = el;
                        }}
                        x={CX[i] + 20}
                        y={BY - 22}
                        className="st-ctitle"
                      >
                        {s.title}
                      </text>
                    </g>
                  </g>
                ))}
              </g>

              <path
                d={pathFrom(0, 5)}
                fill="none"
                stroke="#2F5BFF"
                strokeOpacity="0.22"
                strokeWidth={2}
                strokeDasharray="3 8"
                strokeLinecap="round"
              />
              <path
                ref={curveRef}
                d={pathFrom(0, 5)}
                fill="none"
                stroke="url(#st-curveG)"
                strokeWidth={3.5}
                strokeLinecap="round"
                filter="url(#st-lineShadow)"
              />
              <g>
                {PTS.slice(1, 5).map((p, i) => (
                  <circle
                    key={i}
                    ref={(el) => {
                      pointRefs.current[i] = el;
                    }}
                    cx={p.x}
                    cy={p.y}
                    r={4.5}
                    fill="#fff"
                    stroke="#2F5BFF"
                    strokeWidth={2}
                    style={{ opacity: 0, transition: "opacity .3s" }}
                  />
                ))}
              </g>
              <g ref={pulseRef}>
                <circle
                  className="st-ring"
                  r={18}
                  fill="#2F5BFF"
                  opacity="0.14"
                />
                <circle r={7} fill="#2F5BFF" stroke="#fff" strokeWidth={3} />
              </g>
            </svg>
          </div>
        </div>

        <div ref={holdRef} className="st-hold">
          <span className="st-mouse" />
          Keep scrolling to continue
        </div>
        <canvas ref={canvasRef} className="st-dust" aria-hidden="true" />
      </div>
    </section>
  );
}
