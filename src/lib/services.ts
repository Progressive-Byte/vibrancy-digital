export type ServiceTheme =
  | "strategy"
  | "saas"
  | "content"
  | "seo"
  | "web"
  | "automation"
  | "ai";

export type Service = {
  index: number;
  num: string;
  name: string;
  outcome: string;
  description: string;
  stat: string;
  included: string[];
  proof: {
    value: string;
    label: string;
    note: string;
  };
  theme: ServiceTheme;
  /** Set once the service has its own page. */
  href?: string;
};

export const services: Service[] = [
  {
    index: 0,
    num: "01",
    name: "Digital Marketing Strategy",
    outcome: "Know exactly where to spend.",
    description:
      "A growth plan built on your real funnel data — covering Google, paid, content and AI search, and measured in pipeline, not clicks.",
    stat: "90-day roadmap",
    included: [
      "Go-to-market plan",
      "Positioning & messaging",
      "Market & competitor research",
      "Channel strategy & budget",
      "Marketing audits",
      "GA4 & tracking setup",
    ],
    proof: {
      value: "7+",
      label: "years growing digital brands",
      note: "Strategy first, every engagement",
    },
    theme: "strategy",
    href: "/services/digital-marketing-strategy",
  },
  {
    index: 1,
    num: "02",
    name: "SaaS & App Marketing",
    outcome: "Acquire users who stick.",
    description:
      "We run the full product growth loop — app store, paid campaigns, onboarding and trial-to-paid — so every new user is one you keep.",
    stat: "−52% cost per install",
    included: [
      "SaaS growth strategy",
      "App store optimization",
      "User acquisition",
      "PPC & paid social",
      "Conversion optimization",
      "Onboarding & trial-to-paid",
    ],
    proof: {
      value: "−52%",
      label: "cost per install",
      note: "Fintech app, first quarter",
    },
    theme: "saas",
    href: "/services/saas-app-marketing",
  },
  {
    index: 2,
    num: "03",
    name: "Content Marketing",
    outcome: "Content that ranks and converts.",
    description:
      "Content that ranks, converts and gets shared — from blogs and case studies to social media — built around the questions buyers actually ask.",
    stat: "3x organic sign-ups",
    included: [
      "SEO content",
      "Case studies",
      "Thought leadership",
      "Video & social media",
      "Content calendar",
      "Editorial strategy",
    ],
    proof: {
      value: "3x",
      label: "organic sign-ups",
      note: "B2B SaaS, first two quarters",
    },
    theme: "content",
    href: "/services/content-marketing",
  },
  {
    index: 3,
    num: "04",
    name: "SEO",
    outcome: "Turn search into a predictable channel.",
    description:
      "Technical, on-page and SaaS SEO that turns search into a predictable acquisition channel — and keeps you visible as search moves to AI.",
    stat: "Page one · 300+ keywords",
    included: [
      "Technical SEO",
      "On-page SEO",
      "Programmatic SEO",
      "Link building",
      "Search audits",
      "Content briefs",
    ],
    proof: {
      value: "300+",
      label: "buyer keywords on page one",
      note: "B2B SaaS, six months",
    },
    theme: "seo",
    href: "/services/seo",
  },
  {
    index: 4,
    num: "05",
    name: "Web Design & Development",
    outcome: "Websites built to convert.",
    description:
      "High-converting websites and landing pages, designed and built by product people — wired to your CRM and easy for marketing to edit.",
    stat: "2.4x conversion rate",
    included: [
      "Web design",
      "Landing pages",
      "UI/UX design",
      "Website development",
      "Performance & SEO",
      "CRO & A/B testing",
    ],
    proof: {
      value: "+184%",
      label: "demo requests",
      note: "Fintech website, first quarter",
    },
    theme: "web",
    href: "/services/web-design-development",
  },
  {
    index: 5,
    num: "06",
    name: "Marketing Automation",
    outcome: "Nurture every lead automatically.",
    description:
      "Onboarding, trials, lead scoring and sales handoff for SaaS and apps — built in your CRM and reported in pipeline, not open rates.",
    stat: "62% email open rate",
    included: [
      "Email automation",
      "HubSpot & CRM",
      "Lead nurturing",
      "Lifecycle flows",
      "Lead scoring",
      "Reporting dashboards",
    ],
    proof: {
      value: "62%",
      label: "email open rate",
      note: "B2B SaaS lifecycle program",
    },
    theme: "automation",
    href: "/services/marketing-automation",
  },
  {
    index: 6,
    num: "07",
    name: "AI Marketing",
    outcome: "Be the answer AI recommends.",
    description:
      "Be the answer when buyers ask ChatGPT, Perplexity or Google AI — plus AI agents and workflows that multiply your team's output.",
    stat: "8% → 41% AI share",
    included: [
      "Generative engine optimization",
      "AI SEO",
      "AI automation & agents",
      "AI content",
      "AI visibility audit",
      "Citation tracking",
    ],
    proof: {
      value: "8% → 41%",
      label: "AI share of voice",
      note: "In 90 days · example client",
    },
    theme: "ai",
    href: "/services/ai-marketing",
  },
];

/** The service's own page, or the services section until it has one. */
export function serviceHref(service: Service) {
  return service.href ?? "/#services";
}
