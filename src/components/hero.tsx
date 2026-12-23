"use client";

import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

export function Hero() {
  return (
    <section className="flex flex-1 flex-col items-center justify-center px-6 py-32 text-center">
      <motion.p
        variants={fadeUp}
        initial="hidden"
        animate="show"
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-500"
      >
        Growth marketing for SaaS, apps &amp; software
      </motion.p>
      <motion.h1
        variants={fadeUp}
        initial="hidden"
        animate="show"
        transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
        className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-zinc-950 sm:text-6xl"
      >
        Vibrancy Digital
      </motion.h1>
      <motion.p
        variants={fadeUp}
        initial="hidden"
        animate="show"
        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        className="mt-6 max-w-2xl text-base leading-7 text-zinc-600 sm:text-lg"
      >
        The growth partner for SaaS, apps and software companies. SEO, paid ads,
        content and AI search visibility — run as one engine and measured in
        revenue.
      </motion.p>
    </section>
  );
}
