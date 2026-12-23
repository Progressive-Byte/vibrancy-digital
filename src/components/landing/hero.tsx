"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { navLinks } from "@/lib/content";
import { ArrowUpRight, BrandMark } from "./icons";
import { Magnetic } from "./magnetic";
import { ThemeToggle } from "./theme-toggle";
import "./hero.css";

const FACE_SRC = [
  "/images/people/alli.jpg",
  "/images/people/roderick.png",
  "/images/people/screen-shot.png",
  "/images/people/talisha.jpeg",
  "/images/people/amy.png",
];

const G: Record<string, [string, string, string]> = {
  blue: ["linear-gradient(135deg,#2F5BFF,#19A7F0)", "rgba(47,91,255,.6)", "#2F5BFF"],
  violet: ["linear-gradient(135deg,#6A4BFF,#B07CFF)", "rgba(106,75,255,.6)", "#6A4BFF"],
  indigo: ["linear-gradient(135deg,#3D2BFF,#4F8BFF)", "rgba(61,43,255,.55)", "#3D2BFF"],
  pink: ["linear-gradient(135deg,#B53CFF,#FF5FA2)", "rgba(220,70,200,.55)", "#C53DE0"],
  coral: ["linear-gradient(135deg,#FF6A3D,#FFB23D)", "rgba(255,120,60,.55)", "#F26A3A"],
  teal: ["linear-gradient(135deg,#0FB389,#3DD6C4)", "rgba(15,179,137,.5)", "#0E9F7A"],
  sky: ["linear-gradient(135deg,#1B8CFF,#5FD3FF)", "rgba(27,140,255,.55)", "#1B8CFF"],
  night: ["linear-gradient(135deg,#0A1230,#2F5BFF)", "rgba(20,40,140,.5)", "#24306B"],
};

const SV = {
  spark:
    '<svg viewBox="0 0 40 28" fill="none"><path d="M20 3l2.5 8.5L31 14l-8.5 2.5L20 25l-2.5-8.5L9 14l8.5-2.5z" fill="#fff"/></svg>',
  line:
    '<svg viewBox="0 0 40 28" fill="none"><path d="M2 24 L10 19 L17 21 L25 12 L31 14 L38 4" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="38" cy="4" r="2.6" fill="#fff"/></svg>',
  play:
    '<svg viewBox="0 0 40 28" fill="none"><rect x="6" y="2" width="28" height="24" rx="7" fill="rgba(255,255,255,.22)"/><path d="M17 9l9 5-9 5z" fill="#fff"/></svg>',
  flow:
    '<svg viewBox="0 0 40 28" fill="none"><circle cx="7" cy="14" r="4" fill="#fff"/><circle cx="33" cy="6" r="4" fill="#fff"/><circle cx="33" cy="22" r="4" fill="#fff"/><path d="M11 14h7c3 0 4-8 11-8M18 14c3 0 4 8 11 8" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>',
  bars:
    '<svg viewBox="0 0 40 28" fill="none"><rect x="4" y="16" width="6" height="10" rx="2" fill="rgba(255,255,255,.6)"/><rect x="13" y="11" width="6" height="15" rx="2" fill="rgba(255,255,255,.75)"/><rect x="22" y="6" width="6" height="20" rx="2" fill="rgba(255,255,255,.9)"/><rect x="31" y="2" width="6" height="24" rx="2" fill="#fff"/></svg>',
};

type Item = [string, string, string, keyof typeof G];

const ITEMS: Item[] = [
  ["SEO", "#1", "on Google", "blue"],
  ["AI search", SV.spark, "cited by AI", "violet"],
  ["Reviews", "4.9★", "on G2", "coral"],
  ["Sign-ups", "+38%", "sign-ups", "teal"],
  ["Paid ads", "4.2×", "ROAS", "indigo"],
  ["App Store", "Top 10", "App Store", "sky"],
  ["Email", "62%", "open rate", "pink"],
  ["Pipeline", SV.line, "pipeline", "blue"],
  ["Trial to paid", "3.1×", "trial → paid", "violet"],
  ["Retention", "D30 ↑", "retention", "teal"],
  ["Ad CTR", "6.8%", "click-through", "coral"],
  ["Installs", "250K", "installs", "sky"],
  ["CAC", "−31%", "cost to acquire", "indigo"],
  ["Keywords", "300+", "keywords", "blue"],
  ["Social", "18K", "shares", "pink"],
  ["Web", "98", "page speed", "teal"],
  ["Automation", SV.flow, "auto-nurture", "night"],
  ["Demos", "+184%", "demo requests", "violet"],
  ["AI share", "41%", "AI share of voice", "sky"],
  ["Video", SV.play, "1.2M views", "pink"],
  ["Conversion", "5.4%", "conversion", "coral"],
  ["Authority", "DR 72", "authority", "night"],
  ["Content", "BOFU", "pages live", "indigo"],
  ["Lead quality", SV.bars, "MQL → SQL", "teal"],
];

const GLYPHS = [
  '<circle cx="13" cy="13" r="10" fill="currentColor"/>',
  '<rect x="3" y="3" width="20" height="20" rx="6" fill="currentColor"/>',
  '<path d="M13 3l10.4 18H2.6z" fill="currentColor"/>',
  '<circle cx="13" cy="13" r="8.5" stroke="currentColor" stroke-width="4"/>',
  '<path d="M13 2l11 11-11 11L2 13z" fill="currentColor"/>',
  '<rect x="3" y="5" width="20" height="6" rx="3" fill="currentColor"/><rect x="3" y="15" width="13" height="6" rx="3" fill="currentColor"/>',
  '<path d="M13 3a10 10 0 1 0 0 20z" fill="currentColor"/>',
];

const STAR =
  '<svg viewBox="0 0 44 44" fill="none"><path d="M22 6l3.6 12.4L38 22l-12.4 3.6L22 38l-3.6-12.4L6 22l12.4-3.6z" fill="currentColor"/></svg>';

type Metrics = {
  t: number;
  gap: number;
  cols: number;
  rows: number;
  vr: number;
  R: number;
  yk: number;
  min: number;
  small: boolean;
  vc: number;
};

type Tile = {
  el: HTMLDivElement;
  c: number;
  r: number;
  d: number;
  o: number;
  x: number;
  y: number;
  s: number;
  vx: number;
  vy: number;
  vs: number;
  tx: number;
  ty: number;
  ts: number;
  active: boolean;
  you: boolean;
  free: boolean;
  hx: number;
  hy: number;
  inside: boolean;
  tint: HTMLDivElement | null;
};

type TileEl = HTMLDivElement & { _T?: Tile };

export function Hero() {
  const [revealed, setRevealed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const fieldRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorLabelRef = useRef<HTMLSpanElement>(null);
  const cursorTagRef = useRef<HTMLSpanElement>(null);
  const cursorPathRef = useRef<SVGPathElement>(null);
  const replayHandler = useRef<(() => void) | null>(null);
  const replayBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const fieldNode = fieldRef.current;
    const cursorNode = cursorRef.current;
    const cLabelNode = cursorLabelRef.current;
    const cTagNode = cursorTagRef.current;
    const wordmarkNode = wordmarkRef.current;
    if (!fieldNode || !cursorNode || !cLabelNode || !cTagNode || !wordmarkNode) {
      return;
    }
    const field: HTMLDivElement = fieldNode;
    const cursor: HTMLDivElement = cursorNode;
    const cLabel: HTMLSpanElement = cLabelNode;
    const cTag: HTMLSpanElement = cTagNode;
    const wordmark: HTMLDivElement = wordmarkNode;

    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const wait = (ms: number) => new Promise<void>((res) => window.setTimeout(res, ms));
    (window as Window & { __vdOK?: boolean }).__vdOK = true;
    let disposed = false;

    const sideMQ = window.matchMedia(
      "(max-height:560px) and (min-aspect-ratio:3/2) and (min-width:600px)",
    );

    let M: Metrics = {
      t: 84,
      gap: 18,
      cols: 13,
      rows: 3,
      vr: 1,
      R: 7,
      yk: 2.2,
      min: 0.08,
      small: false,
      vc: 6,
    };
    let tiles: Tile[] = [];
    let you: Tile | null = null;
    let ring: HTMLDivElement | null = null;
    let demo: HTMLDivElement | null = null;
    let active: Tile | null = null;
    let introDone = false;

    function measure(): Metrics {
      const vw = root.clientWidth;
      const vh = window.innerHeight;
      let t: number;
      let gap: number;
      let cols: number;
      let R: number;
      let yk: number;
      let min: number;

      if (sideMQ.matches) {
        t = Math.max(42, Math.min(58, Math.floor((vh - 70) / 5)));
        gap = Math.round(t * 0.17);
        cols = Math.floor((vw * 0.4 + gap) / (t + gap));
        cols = Math.max(3, Math.min(7, cols - (cols % 2 === 0 ? 1 : 0)));
        let rows = Math.floor((vh - 80 + gap) / (t + gap));
        rows = Math.max(3, Math.min(5, rows - (rows % 2 === 0 ? 1 : 0)));
        const vr = (rows - 1) / 2;
        return {
          t,
          gap,
          cols,
          rows,
          vr,
          R: Math.max((cols - 1) / 2, vr) + 1.3,
          yk: 1,
          min: 0.12,
          small: true,
          vc: (cols - 1) / 2,
        };
      }

      if (vw < 640) {
        gap = 10;
        cols = 5;
        t = Math.min(76, Math.floor((vw - 32 - gap * (cols - 1)) / cols));
        R = 4.6;
        yk = 1.4;
        min = 0.18;
      } else {
        if (vw >= 2400 && vh >= 1100) {
          t = 108;
          gap = 22;
        } else if (vw >= 1800 && vh >= 1000) {
          t = 96;
          gap = 20;
        } else if (vw < 1024) {
          t = 72;
          gap = 14;
        } else {
          t = 84;
          gap = 18;
        }
        if (vh < 520) {
          t = Math.min(t, 64);
          gap = Math.min(gap, 12);
        }
        cols = Math.floor((vw - 32 + gap) / (t + gap));
        cols = Math.min(21, cols - (cols % 2 === 0 ? 1 : 0));
        R = (cols - 1) / 2 + 1.1;
        yk = 2.2;
        min = 0.08;
      }

      const top = field.getBoundingClientRect().top + window.scrollY;
      const rows = Math.max(
        3,
        Math.min(6, Math.floor((vh - top - 16 + gap) / (t + gap))),
      );
      return {
        t,
        gap,
        cols,
        rows,
        vr: 1,
        R,
        yk,
        min,
        small: t < 70,
        vc: (cols - 1) / 2,
      };
    }

    function placeDemo() {
      if (!demo || !you) return;
      demo.style.left = you.hx + M.t * 0.44 + "px";
      demo.style.top = you.hy + M.t * 0.36 + "px";
    }

    function build() {
      M = measure();
      const { t, gap, cols, rows, R, yk, min, small } = M;
      field.innerHTML = "";
      field.style.setProperty("--t", t + "px");
      field.style.setProperty("--gap", gap + "px");
      field.style.setProperty("--cols", String(cols));
      field.style.setProperty("--r", Math.round(t * 0.26) + "px");
      field.classList.toggle("vh-small", small);
      const vc = (cols - 1) / 2;
      const vr = M.vr;
      M.vc = vc;
      tiles = [];
      you = null;
      ring = null;
      let k = 0;
      let seed = 11;
      const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const el = document.createElement("div") as TileEl;
          const d = Math.hypot(c - vc, (r - vr) * yk);
          const o = Math.max(0, 1 - Math.pow(d / R, 1.4));
          const T: Tile = {
            el,
            c,
            r,
            d,
            o,
            x: 0,
            y: 0,
            s: 1,
            vx: 0,
            vy: 0,
            vs: 0,
            tx: 0,
            ty: 0,
            ts: 1,
            active: false,
            you: false,
            free: true,
            hx: 0,
            hy: 0,
            inside: false,
            tint: null,
          };

          if (r === vr && c === vc) {
            el.className = "vh-tile vh-you";
            el.innerHTML = `<div class="vh-ring"></div><div class="vh-inner"><div class="vh-fill"></div><div class="vh-shine"></div><span class="vh-ripple"></span><div class="vh-mark">${STAR}</div><div class="vh-edge"></div></div>`;
            el.dataset.topic = "Your product";
            el.dataset.color = "#2F5BFF";
            T.you = true;
            you = T;
            ring = el.querySelector(".vh-ring");
          } else if (o < min) {
            el.className = "vh-tile vh-gone";
            field.appendChild(el);
            continue;
          } else {
            const it = ITEMS[(k * 7 + r * 3) % ITEMS.length];
            k++;
            const g = G[it[3]];
            el.className = "vh-tile";
            el.style.setProperty("--o", (Math.round(o * 100) / 100).toString());
            el.style.setProperty("--g", g[0]);
            el.style.setProperty("--sh", g[1]);
            el.dataset.topic = it[0];
            el.dataset.color = g[2];
            const v = it[1].startsWith("<svg")
              ? it[1]
              : `<span>${it[1]}</span>`;
            el.innerHTML = `<div class="vh-inner"><div class="vh-fill"></div><div class="vh-tint"></div><span class="vh-ripple"></span><div class="vh-glyph"><svg viewBox="0 0 26 26" fill="none">${GLYPHS[Math.floor(rnd() * GLYPHS.length)]}</svg></div><div class="vh-content"><div class="vh-v">${v}</div><div class="vh-c">${it[2]}</div></div></div>`;
            T.tint = el.querySelector(".vh-tint");
          }
          el._T = T;
          field.appendChild(el);
          tiles.push(T);
        }
      }

      for (const T of tiles) {
        T.hx = T.el.offsetLeft + t / 2;
        T.hy = T.el.offsetTop + t / 2;
      }
      demo = document.createElement("div");
      demo.className = "vh-demo";
      demo.innerHTML =
        '<svg viewBox="0 0 26 26" fill="none"><path d="M4 3l17 8.5-7.2 1.9L10.6 21z" fill="#2F5BFF" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg><span class="vh-tag">Your buyer</span>';
      field.appendChild(demo);
      placeDemo();
      active = null;
    }

    /* ---------- physics ---------- */
    let K = 210;
    let D = 17;
    const impulses: {
      T: Tile;
      at: number;
      ix: number;
      iy: number;
      is: number;
    }[] = [];
    let last = 0;
    let running = false;
    let rafPhysics = 0;
    let mx = -1e4;
    let my = -1e4;
    let magnet = false;

    function tick(now: number) {
      const dt = Math.min(0.032, (now - (last || now)) / 1000);
      last = now;
      const fr = field.getBoundingClientRect();
      const px = mx - fr.left;
      const py = my - fr.top;
      for (let i = impulses.length - 1; i >= 0; i--) {
        const p = impulses[i];
        if (now >= p.at) {
          p.T.vx += p.ix;
          p.T.vy += p.iy;
          p.T.vs += p.is;
          impulses.splice(i, 1);
        }
      }
      let moving = impulses.length > 0;
      for (const T of tiles) {
        if (!T.free) continue;
        let tx = 0;
        let ty = 0;
        let ts = T.active ? (T.you ? 1.24 : 1.1) : 1;
        if (magnet && !reduce) {
          const dx = px - T.hx;
          const dy = py - T.hy;
          const dist = Math.hypot(dx, dy);
          const rad = M.t * 2.6;
          if (dist < rad && dist > 1) {
            const f = 1 - dist / rad;
            tx = (dx / dist) * 7 * f;
            ty = (dy / dist) * 7 * f;
            if (!T.active) ts += 0.05 * f;
          }
        }
        T.tx = tx;
        T.ty = ty;
        T.ts = ts;
        for (let n = 0; n < 2; n++) {
          const h = dt / 2;
          T.vx += (-K * (T.x - T.tx) - D * T.vx) * h;
          T.x += T.vx * h;
          T.vy += (-K * (T.y - T.ty) - D * T.vy) * h;
          T.y += T.vy * h;
          T.vs += (-K * (T.s - T.ts) - D * T.vs) * h;
          T.s += T.vs * h;
        }
        const dev = Math.hypot(T.x - T.tx, T.y - T.ty) + Math.abs(T.s - T.ts) * 40;
        if (dev > 0.02 || Math.abs(T.vx) + Math.abs(T.vy) > 0.02) moving = true;
        T.el.style.transform = `translate3d(${T.x.toFixed(2)}px,${T.y.toFixed(2)}px,0) scale(${T.s.toFixed(4)})`;
        if (T.tint) {
          T.tint.style.opacity = T.active ? "0" : Math.min(0.6, dev / 9).toFixed(3);
        }
      }
      if (moving || magnet) rafPhysics = requestAnimationFrame(tick);
      else {
        running = false;
        last = 0;
      }
    }

    function kick() {
      if (!running) {
        running = true;
        rafPhysics = requestAnimationFrame(tick);
      }
    }

    function wave(src: Tile, power = 1) {
      if (reduce) return;
      const now = performance.now();
      const speed = M.t * 13;
      for (const T of tiles) {
        if (T === src) {
          T.vs += -2.2 * power;
          continue;
        }
        const dx = T.hx - src.hx;
        const dy = T.hy - src.hy;
        const d = Math.hypot(dx, dy);
        const a = Math.exp(-d / (M.t * 3.6)) * power;
        if (a < 0.03) continue;
        impulses.push({
          T,
          at: now + (d / speed) * 1000,
          ix: (dx / d) * 230 * a,
          iy: (dy / d) * 230 * a,
          is: 0.9 * a,
        });
      }
      kick();
    }

    function activate(T: Tile, x?: number | null, y?: number | null, power = 1) {
      if (active === T) return;
      if (active) deactivate(active);
      active = T;
      T.active = true;
      const el = T.el;
      const rp = el.querySelector<HTMLSpanElement>(".vh-ripple");
      if (rp) {
        if (x != null && y != null) {
          const b = el.getBoundingClientRect();
          rp.style.left = ((x - b.left) / b.width) * 100 + "%";
          rp.style.top = ((y - b.top) / b.height) * 100 + "%";
        } else {
          rp.style.left = "50%";
          rp.style.top = "50%";
        }
      }
      el.classList.remove("vh-on");
      void el.offsetWidth;
      el.classList.add("vh-on");
      if (T.you) {
        if (ring) {
          ring.classList.remove("vh-pulse");
          void ring.offsetWidth;
          ring.classList.add("vh-pulse");
        }
        if (introDone && !inField) demo?.classList.add("vh-show");
      } else {
        demo?.classList.remove("vh-show");
      }
      wave(T, power);
      kick();
    }

    function deactivate(T: Tile) {
      T.active = false;
      T.el.classList.remove("vh-on");
      if (T.you) {
        ring?.classList.remove("vh-pulse");
        demo?.classList.remove("vh-show");
      }
      if (active === T) active = null;
      kick();
    }

    /* ---------- pointer + cursor ---------- */
    let cx = 0;
    let cy = 0;
    let inField = false;
    let craf = 0;
    let idleTimer = 0;

    function cursorLoop() {
      cx += (mx - cx) * 0.38;
      cy += (my - cy) * 0.38;
      cursor.style.transform = `translate3d(${cx - 4}px,${cy - 3}px,0)`;
      craf = inField ? requestAnimationFrame(cursorLoop) : 0;
    }

    function setCursor(T: Tile | null) {
      if (T) {
        cLabel.textContent = T.el.dataset.topic ?? "";
        cTag.style.background = T.el.dataset.color ?? "#2F5BFF";
        cursor.style.setProperty("--cc", T.el.dataset.color ?? "#2F5BFF");
        cursor.classList.remove("vh-bare");
        cursor.classList.add("vh-on-tile");
      } else {
        cursor.classList.add("vh-bare");
        cursor.classList.remove("vh-on-tile");
      }
    }

    let hoverT: Tile | null = null;

    function onPointerMove(e: PointerEvent) {
      if (!fine.matches || !introDone) return;
      mx = e.clientX;
      my = e.clientY;
      window.clearTimeout(idleTimer);
      if (!inField) {
        inField = true;
        cx = mx;
        cy = my;
        cursor.classList.add("vh-show");
        demo?.classList.remove("vh-show");
        magnet = true;
        kick();
        if (!craf) craf = requestAnimationFrame(cursorLoop);
      }
      const hit = document.elementFromPoint(mx, my)?.closest(".vh-tile") as
        | TileEl
        | null;
      const T = hit?._T ?? null;
      if (T !== hoverT) {
        hoverT = T;
        setCursor(T);
        if (T) activate(T, mx, my);
        else if (active) deactivate(active);
      }
    }

    function onPointerLeave() {
      if (!fine.matches || !introDone) return;
      inField = false;
      magnet = false;
      hoverT = null;
      mx = my = -1e4;
      cursor.classList.remove("vh-show");
      if (active && !active.you) deactivate(active);
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        if (you) activate(you, null, null, 0.7);
        demo?.classList.add("vh-show");
      }, 900);
      kick();
    }

    function onPointerDown(e: PointerEvent) {
      if (!introDone) return;
      const hit = (e.target as Element | null)?.closest(".vh-tile") as
        | TileEl
        | null;
      if (!hit || !hit._T) return;
      const T = hit._T;
      if (fine.matches) {
        cursor.classList.add("vh-press");
        window.setTimeout(() => cursor.classList.remove("vh-press"), 160);
      }
      if (active !== T) {
        activate(T, e.clientX, e.clientY, 1.6);
      } else {
        const rp = T.el.querySelector<HTMLSpanElement>(".vh-ripple");
        if (rp) {
          rp.style.left = "50%";
          rp.style.top = "50%";
        }
        T.el.classList.remove("vh-on");
        void T.el.offsetWidth;
        T.el.classList.add("vh-on");
        wave(T, 1.6);
      }
      if (!fine.matches) {
        stopAuto();
        window.clearTimeout(idleTimer);
        idleTimer = window.setTimeout(() => startAuto(), 2600);
      }
    }

    /* ---------- touch auto loop ---------- */
    let auto = 0;
    let autoStep = 0;

    function startAuto() {
      stopAuto();
      if (fine.matches || reduce || !introDone) return;
      const pool = tiles.filter((T) => !T.you && T.o >= 0.3);
      let order: Tile[] = [];
      const next = () => {
        if (document.hidden || disposed) return;
        const phase = autoStep++ % 4;
        if (phase === 0) {
          if (you) activate(you, null, null, 0.7);
          return;
        }
        if (!order.length) {
          order = pool.slice().sort(() => Math.random() - 0.5);
        }
        const T = order.pop();
        if (T) activate(T, null, null, 0.8);
      };
      autoStep = 1;
      auto = window.setInterval(next, 1700);
    }

    function stopAuto() {
      if (auto) window.clearInterval(auto);
      auto = 0;
    }

    /* ---------- intro ---------- */
    function revealCopy() {
      root.classList.remove("vh-hold");
      setRevealed(true);
    }

    function finish() {
      revealCopy();
      for (const T of tiles) {
        T.el.style.opacity = "";
        T.el.classList.remove("vh-flash");
        T.free = true;
      }
      K = 210;
      D = 17;
      field!.classList.toggle("vh-live", fine.matches);
      introDone = true;
      if (!active && you) activate(you, null, null, 0);
      demo?.classList.add("vh-show");
      startAuto();
    }

    let introRun = 0;

    async function intro() {
      const id = ++introRun;
      introDone = false;
      stopAuto();
      field.classList.remove("vh-live");
      demo?.classList.remove("vh-show");
      if (active) deactivate(active);
      for (const T of tiles) T.free = reduce;

      if (reduce) {
        revealCopy();
        for (const T of tiles) {
          T.x = T.y = 0;
          T.s = 1;
          T.el.style.transform = "";
        }
        finish();
        return;
      }

      window.scrollTo(0, 0);
      root.classList.add("vh-hold");
      setRevealed(false);

      const fr = field.getBoundingClientRect();
      const vw = root.clientWidth;
      const vh = window.innerHeight;
      const s = M.cols <= 5 ? 0.62 : 0.52;
      const cyScreen = vh * 0.44;
      const span = Math.min(2, M.vc);
      const pitch = (M.t + M.gap) * s;

      for (const T of tiles) {
        const cc = Math.max(-span - 0.5, Math.min(span + 0.5, T.c - M.vc));
        const inside = Math.abs(T.c - M.vc) <= span;
        const gx = vw / 2 - fr.left + cc * pitch;
        const gy = cyScreen - fr.top + (T.r - M.vr) * pitch;
        T.x = gx - T.hx;
        T.y = gy - T.hy;
        T.s = inside ? 0 : s * 0.6;
        T.vx = T.vy = T.vs = 0;
        T.inside = inside;
        T.el.style.opacity = inside ? "1" : "0";
        T.el.style.transform = `translate3d(${T.x}px,${T.y}px,0) scale(${T.s})`;
        T.el.classList.remove("vh-on", "vh-flash");
      }

      const block = tiles.filter((T) => T.inside);
      const tStart = performance.now();
      await new Promise<void>((res) => {
        const f = (now: number) => {
          if (id !== introRun || disposed) {
            res();
            return;
          }
          const el = now - tStart;
          for (const T of block) {
            const delay = T.d * 70;
            const p = Math.max(0, Math.min(1, (el - delay) / 420));
            const e = 1 + 2.2 * Math.pow(p - 1, 3) + 1.2 * Math.pow(p - 1, 2);
            T.s = s * (T.you ? 1.24 : 1) * e;
            T.el.style.transform = `translate3d(${T.x}px,${T.y}px,0) scale(${T.s})`;
          }
          if (el < 760) requestAnimationFrame(f);
          else res();
        };
        requestAnimationFrame(f);
      });
      if (id !== introRun || disposed) return;

      wordmark.style.top = cyScreen + pitch * 1.5 + 30 + "px";
      wordmark.classList.add("vh-show");

      const ring1 = block
        .filter((T) => !T.you)
        .sort(
          (a, b) =>
            Math.atan2(a.r - M.vr, a.c - M.vc) -
            Math.atan2(b.r - M.vr, b.c - M.vc),
        );
      for (let i = 0; i < ring1.length; i++) {
        const T = ring1[i];
        window.setTimeout(() => {
          if (id !== introRun || disposed) return;
          T.el.classList.add("vh-flash");
          window.setTimeout(() => T.el.classList.remove("vh-flash"), 300);
        }, i * 62);
      }
      await wait(ring1.length * 62 + 200);
      if (id !== introRun || disposed) return;
      if (you) {
        you.el.classList.add("vh-flash");
        await wait(420);
      }
      if (id !== introRun || disposed) return;

      wordmark.classList.remove("vh-show");
      K = 120;
      D = 14;
      for (const T of tiles) {
        const delay = T.inside ? T.d * 26 : 120 + T.d * 45;
        window.setTimeout(() => {
          if (id !== introRun || disposed) return;
          if (!T.inside) {
            T.s = s * 0.6;
            T.el.style.opacity = "";
          } else {
            T.el.style.opacity = T.you ? "1" : "";
          }
          T.vy += 40;
          T.free = true;
          kick();
        }, delay);
      }
      await wait(950);
      if (id !== introRun || disposed) return;

      K = 210;
      D = 17;
      if (you) {
        you.el.classList.remove("vh-flash");
        activate(you, null, null, 1.3);
      }
      await wait(900);
      if (id !== introRun || disposed) return;

      if (demo) {
        demo.style.transition = "none";
        demo.style.transform = `translate(${M.t * 1.8}px,${M.t * 1.3}px)`;
        void demo.offsetWidth;
        demo.style.transition = "";
        demo.classList.add("vh-show");
        demo.style.transform = "none";
      }
      await wait(900);
      if (id !== introRun || disposed) return;

      if (you) {
        you.el.classList.remove("vh-on");
        void you.el.offsetWidth;
        you.el.classList.add("vh-on");
        wave(you, 0.8);
      }
      await wait(500);
      if (id !== introRun || disposed) return;

      finish();
    }

    /* ---------- boot ---------- */
    build();
    replayHandler.current = intro;

    if (document.fonts?.ready) {
      Promise.race([document.fonts.ready, wait(1200)]).then(() => {
        if (!disposed) intro();
      });
    } else {
      intro();
    }

    field.addEventListener("pointermove", onPointerMove);
    field.addEventListener("pointerleave", onPointerLeave);
    field.addEventListener("pointerdown", onPointerDown);

    const keyOf = (m: Metrics) => m.cols + "x" + m.t + "x" + m.rows;
    let key = keyOf(M);
    let rz = 0;
    function onResize() {
      window.clearTimeout(rz);
      rz = window.setTimeout(() => {
        if (disposed) return;
        const m = measure();
        if (keyOf(m) !== key) {
          key = keyOf(m);
          if (introDone) {
            build();
            finish();
          }
        } else {
          for (const T of tiles) {
            T.hx = T.el.offsetLeft + M.t / 2;
            T.hy = T.el.offsetTop + M.t / 2;
          }
          placeDemo();
        }
      }, 150);
    }
    window.addEventListener("resize", onResize);

    let lastTheme = root.getAttribute("data-vd") || "light";
    const themeObserver = new MutationObserver(() => {
      const next = root.getAttribute("data-vd") || "light";
      if (next === lastTheme) return;
      lastTheme = next;
      if (introDone && tiles.length) {
        const src = active || you;
        if (src) wave(src, 1.1);
      }
    });
    themeObserver.observe(root, {
      attributes: true,
      attributeFilter: ["data-vd"],
    });

    function onVisibility() {
      if (!document.hidden && introDone && !fine.matches) startAuto();
    }
    document.addEventListener("visibilitychange", onVisibility);

    function onFineChange() {
      if (introDone) {
        field.classList.toggle("vh-live", fine.matches);
        startAuto();
      }
    }
    fine.addEventListener("change", onFineChange);

    const heroEl = field.closest(".vh-hero");
    const replayBtn = replayBtnRef.current;
    let replayObserver: IntersectionObserver | null = null;
    if (heroEl && replayBtn && "IntersectionObserver" in window) {
      replayObserver = new IntersectionObserver(
        (entries) => {
          replayBtn.classList.toggle("vh-hide", !entries[0].isIntersecting);
        },
        { threshold: 0.05 },
      );
      replayObserver.observe(heroEl);
    }

    return () => {
      replayObserver?.disconnect();
      disposed = true;
      introRun++;
      stopAuto();
      if (rafPhysics) cancelAnimationFrame(rafPhysics);
      if (craf) cancelAnimationFrame(craf);
      window.clearTimeout(idleTimer);
      window.clearTimeout(rz);
      field.removeEventListener("pointermove", onPointerMove);
      field.removeEventListener("pointerleave", onPointerLeave);
      field.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      fine.removeEventListener("change", onFineChange);
      themeObserver.disconnect();
      field.innerHTML = "";
      replayHandler.current = null;
      root.classList.remove("vh-hold");
    };
  }, []);

  return (
    <div className={`vh-root ${revealed ? "vh-ready" : ""}`}>
      <div className="vh-wrap">
        <header className="vh-nav vd-nav">
          <a
            className="vh-brand"
            href="#top"
            aria-label="Vibrancy Digital home"
          >
            <BrandMark className="vh-brand-mark" />
            Vibrancy Digital
          </a>
          <nav className="vh-links" aria-label="Primary">
            {navLinks.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                aria-current={index === 0 ? "page" : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="vh-actions">
            <ThemeToggle className="vh-toggle" />
            <a className="vh-contact" href="#contact">
              Contact
            </a>
            <a className="vh-book" href="#contact">
              Book a call
            </a>
            <button
              className="vh-menu-btn"
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <svg viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path
                  d="M2.5 5.5h13M2.5 12.5h13"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                className="vh-sheet"
                initial={{ opacity: 0, y: -10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                {navLinks.map((link) => (
                  <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
                    {link.label}
                  </a>
                ))}
                <a href="#contact" onClick={() => setMenuOpen(false)}>
                  Contact
                </a>
                <a
                  className="vh-book"
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                >
                  Book a call
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        <section className="vh-hero" id="top">
          <div className="vh-copy hero-copy">
            <div className="vh-eyebrow">
              <i aria-hidden="true" />
              <span className="vh-eb-long">
                GROWTH MARKETING FOR SAAS, APPS &amp; SOFTWARE
              </span>
              <span className="vh-eb-short">
                GROWTH MARKETING FOR SAAS &amp; APPS
              </span>
            </div>
            <h1>
              <span className="vh-l">We make digital products</span>{" "}
              <span className="vh-l vh-g">impossible to ignore.</span>
            </h1>
            <p className="vh-sub">
              <span className="vh-sub-long">
                Vibrancy Digital is the growth partner for SaaS, apps and
                software companies. SEO, paid ads, content and AI search
                visibility — run as one engine and measured in revenue.
              </span>
              <span className="vh-sub-short">
                SEO, paid ads, content and AI search — run as one growth engine
                for SaaS and apps, and measured in revenue.
              </span>
            </p>
            <div className="vh-lower">
              <div className="vh-ctas">
                <Magnetic strength={8}>
                  <a className="vd-btn vd-btn-primary" href="#contact">
                    Get your free growth audit
                    <ArrowUpRight width={16} height={16} />
                  </a>
                </Magnetic>
                <a className="vd-btn vd-btn-ghost" href="#work">
                  See our work
                  <ArrowUpRight width={16} height={16} />
                </a>
              </div>
              <div className="vh-proof">
                <div className="vh-faces">
                  {FACE_SRC.map((src) => (
                    <Image
                      key={src}
                      className="vh-face"
                      src={src}
                      width={44}
                      height={44}
                      alt=""
                      draggable={false}
                    />
                  ))}
                </div>
                <div className="vh-rating">
                  <b>★★★★★ 4.9/5</b>
                  <span>from 120+ founders</span>
                </div>
              </div>
            </div>
          </div>

          <div className="vh-field" id="field" ref={fieldRef} aria-hidden="true" />

          <div className="vh-proof vh-proof-m">
            <div className="vh-faces">
              {FACE_SRC.map((src) => (
                <Image
                  key={src}
                  className="vh-face"
                  src={src}
                  width={44}
                  height={44}
                  alt=""
                  draggable={false}
                />
              ))}
            </div>
            <div className="vh-rating">
              <b>★★★★★ 4.9/5</b>
              <span>from 120+ founders</span>
            </div>
          </div>
        </section>

        <button
          ref={replayBtnRef}
          className="vh-replay"
          type="button"
          onClick={() => replayHandler.current?.()}
        >
          <svg viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path
              d="M2.5 7a4.5 4.5 0 108-2.8M10.5 1.5v3h-3"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Replay intro
        </button>
      </div>

      <div className="vh-wordmark" ref={wordmarkRef} aria-hidden="true">
        Vibrancy Digital
      </div>
      <div className="vh-cursor vh-bare" ref={cursorRef} aria-hidden="true">
        <span className="vh-dot" />
        <svg viewBox="0 0 26 26" fill="none">
          <path
            ref={cursorPathRef}
            d="M4 3l17 8.5-7.2 1.9L10.6 21z"
            fill="#2F5BFF"
            stroke="#fff"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
        <span className="vh-tag" ref={cursorTagRef}>
          <i />
          <span ref={cursorLabelRef} />
        </span>
      </div>
    </div>
  );
}
