import {
  saasFunnel,
  saasPhases,
  saasServices,
  saasTools,
  storeChanges,
} from "../saas-page";
import { fixed } from "./define";
import { homeCopy } from "./home";

export const saasCopy = {
  top: { secondary: "See how we work" },
  problems: {
    label: "The problem",
    title: "Sound",
    highlight: "familiar?",
    side: "App and SaaS growth stalls between teams — paid, store and product run separately. We run them as one funnel.",
    fixLabel: "We fix it with",
    pains: fixed([
      {
        who: "Head of Growth · Subscription app",
        quote: "“Our cost per install doubled. Revenue didn’t.”",
        fix: "Apple Search Ads + creative testing",
      },
      {
        who: "Founder · Mobile app",
        quote: "“People see our store page. They don’t install.”",
        fix: "App store optimization",
      },
      {
        who: "VP Growth · B2B SaaS",
        quote: "“Trials are up. Paid conversions aren’t.”",
        fix: "Onboarding & trial-to-paid",
      },
      {
        who: "CMO · SaaS & app",
        quote: "“Every agency reports installs. Nobody reports payback.”",
        fix: "One payback dashboard",
      },
    ]),
  },
  funnel: {
    label: "The funnel",
    title: "Every stage,",
    highlight: "one team.",
    side: "Most app agencies stop at the install. We work every stage — and show you where the biggest leak is before we spend a dollar.",
    chartTitle: "Of every 1,000 store visitors",
    chartTag: "Example funnel",
    items: fixed(saasFunnel),
    leak: "Biggest leak · 68% drop",
    firstLabel: "What we do first",
    first:
      "Fix day-7 activation before buying more installs. Every install we buy is then worth more.",
  },
  services: {
    label: "What we do",
    title: "Six services,",
    highlight: "one funnel.",
    side: "Each run by a specialist, and all reported against one number: what it costs to win a paying user — and how fast you earn it back.",
    items: saasServices,
    movesLabel: "Moves",
  },
  store: {
    label: "Store listing",
    title: "Same app.",
    highlight: "Better first impression.",
    side: "Most people decide in a few seconds of scrolling your store page. We rewrite and redesign it, then A/B test every change.",
    changes: storeChanges,
    note: "Illustration using a fintech client’s real app screens. The before-state is recreated for comparison.",
    hint: "Drag the handle to compare.",
  },
  proof: {
    title: "Unit economics,",
    highlight: "not vanity metrics.",
    kind: "Fintech app · User acquisition",
    tags: ["ASO", "Search ads", "Creative"],
    value: "−52%",
    result: "cost per install, first quarter",
    text: "Store listing rewritten and tested, search ads bid to payback, and fresh creative every week.",
    role: "Who signs off your plan",
    note: "Reviews every UA plan before spend.",
    image: "/images/saas/case.webp",
    imageAlt:
      "A fintech app open on a phone, showing a portfolio with three trading pairs",
  },
  start: {
    label: "How we start",
    title: "Fix the leaks first,",
    highlight: "then scale.",
    side: "No long contracts. If the numbers aren’t moving by month three, you can walk.",
    chartTitle: "Ad spend, by phase",
    items: fixed(saasPhases),
    noteLabel: "Your time:",
    note: "about 2 hours in week 1, then 30 minutes a week.",
  },
  pricing: {
    label: "Pricing",
    title: "A flat fee for the team.",
    highlight: "Your budget stays yours.",
    side: "One retainer for the work, plus your own media spend. No hidden markups.",
    policyLabel: "Not sure yet?",
    policy:
      "Start with the free App Store & UA audit. Your quote comes with it.",
    toolsLabel: "Works in",
    tools: saasTools,
  },
  faq: { ...homeCopy.faq, label: "FAQ" },
  cta: {
    label: "Your next step",
    title: "See what your users",
    highlight: "really cost you.",
    body: "Get a free App Store & UA audit — your store listing, paid channels and onboarding, with the three fixes we’d make first.",
    placeholder: "Your App Store or Google Play link",
    error: "Please paste your store link or website first.",
    button: "Get my free App Store & UA audit",
    note: "Prepared by our ASO and paid acquisition leads — not a bot.",
  },
};
