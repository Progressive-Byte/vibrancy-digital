import { aiFaqs, aiPrices } from "./ai-page";
import { automationFaqs, automationModels } from "./automation-page";
import { contentFaqs, contentPrices } from "./content-page";
import { saasFaqs, saasPrices } from "./saas-page";
import { seoFaqs, seoPrices } from "./seo-page";
import type { Service, ServiceTheme } from "./services";
import { strategyFaqs, strategyPrices } from "./strategy-page";
import { webFaqs, webPrices } from "./web-page";

export type Question = { question: string; answer: string };

export type Price = {
  title: string;
  text: string;
  price: string;
  unit: string;
  chips: string[];
  badge?: string;
};

export type ServiceHeroCopy = {
  eyebrow: string;
  title: string;
  highlight: string;
  lead: string;
  cta: string;
  checks: string[];
  caption?: string;
};

export type ServicePageCopy = {
  hero: ServiceHeroCopy;
  seo: { title: string; description: string };
  prices: Price[];
  faqs: Question[];
};

export type SiteService = Service & ServicePageCopy;

/** What each service page says until it is edited in the dashboard. */
export const servicePages: Record<ServiceTheme, ServicePageCopy> = {
  strategy: {
    hero: {
      eyebrow: "Digital Marketing Strategy · SaaS & apps",
      title: "Know exactly where",
      highlight: "your next dollar goes.",
      lead: "A growth plan built on your real funnel data — covering Google, paid, content and AI search, and measured in pipeline, not clicks.",
      cta: "Get your free growth audit",
      checks: [
        "Senior strategist on every audit",
        "90-day start, then month-to-month",
      ],
      caption:
        "Example split. Your plan sets yours — and re-ranks it every quarter.",
    },
    seo: {
      title: "Digital marketing strategy for SaaS & apps",
      description:
        "A growth plan built on your real funnel data — covering Google, paid, content and AI search, and measured in pipeline, not clicks.",
    },
    prices: strategyPrices,
    faqs: strategyFaqs,
  },
  saas: {
    hero: {
      eyebrow: "SaaS & App Marketing · ASO + user acquisition",
      title: "Growth measured",
      highlight: "to payback, not installs.",
      lead: "App store optimization, paid acquisition and onboarding for SaaS and apps — run as one funnel and reported in days to payback and retention.",
      cta: "Get a free App Store & UA audit",
      checks: ["iOS, Google Play and web", "Media from $10k a month"],
      caption:
        "Example for a subscription app. Your audit maps your real numbers.",
    },
    seo: {
      title: "SaaS & app marketing, measured to payback",
      description:
        "App store optimization, paid acquisition and onboarding for SaaS and apps — run as one funnel and reported in days to payback and retention.",
    },
    prices: saasPrices,
    faqs: saasFaqs,
  },
  content: {
    hero: {
      eyebrow: "Content Marketing · B2B SaaS",
      title: "Expert-led content.",
      highlight: "Measured in sign-ups.",
      lead: "We interview the people who know your product, then write the comparison pages, use cases and guides your buyers read before they sign up.",
      cta: "Get a free content audit",
      checks: [
        "Every piece starts with an interview",
        "A person writes every sentence",
      ],
      caption: "Illustrative example — fictional product.",
    },
    seo: {
      title: "Expert-led content marketing for B2B SaaS",
      description:
        "We interview the people who know your product, then write the comparison pages, use cases and guides your buyers read before they sign up.",
    },
    prices: contentPrices,
    faqs: contentFaqs,
  },
  seo: {
    hero: {
      eyebrow: "SaaS SEO · Google + AI search",
      title: "Found on Google.",
      highlight: "Named by AI.",
      lead: "SEO for SaaS, measured in trials and demos — not traffic. And because our developers build the fixes, recommendations actually ship.",
      cta: "Get a free SEO audit",
      checks: [
        "Fixes built by our own developers",
        "The audit is yours to keep",
      ],
      caption: "Example. Your audit shows your real numbers.",
    },
    seo: {
      title: "SaaS SEO & AI search",
      description:
        "SEO for SaaS, measured in trials and demos — not traffic. Our own developers build the fixes, so recommendations actually ship.",
    },
    prices: seoPrices,
    faqs: seoFaqs,
  },
  web: {
    hero: {
      eyebrow: "Web Design & Development · SaaS & apps",
      title: "A website that",
      highlight: "fills your pipeline.",
      lead: "Designed and built in-house for SaaS and apps — wired to your CRM, safe to migrate, easy for marketing to edit, and improved every month.",
      cta: "Get a free website teardown",
      checks: [
        "Design and build under one roof",
        "Rankings protected at launch",
      ],
    },
    seo: {
      title: "Web design & development for SaaS and apps",
      description:
        "Designed and built in-house for SaaS and apps — wired to your CRM, safe to migrate, easy for marketing to edit, and improved every month.",
    },
    prices: webPrices,
    faqs: webFaqs,
  },
  automation: {
    hero: {
      eyebrow: "Marketing Automation · HubSpot + Customer.io",
      title: "Automation that",
      highlight: "shows up in revenue.",
      lead: "Onboarding, trials, lead scoring and sales handoff for SaaS and apps — built in your HubSpot or Customer.io and reported in pipeline, not open rates.",
      cta: "Get a free lifecycle review",
      checks: ["Works in your existing portal", "Sales-led and product-led"],
    },
    seo: {
      title: "Marketing automation for SaaS and apps",
      description:
        "Onboarding, trials, lead scoring and sales handoff for SaaS and apps — built in your HubSpot or Customer.io and reported in pipeline, not open rates.",
    },
    prices: automationModels,
    faqs: automationFaqs,
  },
  ai: {
    hero: {
      eyebrow: "AI Marketing · GEO + AI agents",
      title: "Be the answer",
      highlight: "AI recommends.",
      lead: "Get on the shortlist when buyers ask ChatGPT, Perplexity and Google AI — and put AI agents to work, with people approving every step.",
      cta: "Run a free AI visibility check",
      checks: ["Method published, no hype", "No guaranteed mentions"],
      caption:
        "Illustrative answer — fictional product. Real answers vary by session.",
    },
    seo: {
      title: "AI marketing: GEO and AI agents",
      description:
        "Get on the shortlist when buyers ask ChatGPT, Perplexity and Google AI — and put AI agents to work, with people approving every step.",
    },
    prices: aiPrices,
    faqs: aiFaqs,
  },
};
