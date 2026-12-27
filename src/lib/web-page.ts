/** Copy and example data for /services/web-design-development. */

/** `x` and `y` place the pin on the 760 × 600 picture. */
export const webParts = [
  {
    title: "Product story",
    text: "The real product, explained in the first screen.",
    x: 347,
    y: 361,
  },
  {
    title: "Pages buyers check",
    text: "Pricing, comparison and integration pages.",
    x: 413,
    y: 94,
  },
  {
    title: "Blocks marketing can edit",
    text: "New pages without a developer or a ticket.",
    x: 305,
    y: 409,
  },
  {
    title: "Wired to your CRM",
    text: "Every form and click lands in HubSpot and GA4.",
    x: 440,
    y: 238,
  },
  {
    title: "Technical SEO built in",
    text: "Fast pages, clean code, schema and redirects.",
    x: 644,
    y: 51,
  },
];

export const webChanges = [
  {
    title: "Product first",
    text: "The real product in the first screen, not stock photos.",
  },
  {
    title: "Pages buyers check",
    text: "Pricing and comparison pages, one click away.",
  },
  {
    title: "One clear path",
    text: "Every page ends with the same short demo form.",
  },
];

export const webMigration = [
  { when: "Before launch", text: "Every old URL mapped and redirected." },
  {
    when: "Launch day",
    text: "Staging signed off, tracking tested.",
    current: true,
  },
  {
    when: "After launch",
    text: "30 days of ranking checks, rollback ready.",
  },
];

export const webSites = [
  {
    name: "Haven",
    kind: "Fintech · Mortgage platform",
    image: "/images/web/haven.webp",
  },
  {
    name: "True Sea Moss",
    kind: "E-commerce · Wellness",
    image: "/images/web/moss.webp",
  },
  {
    name: "Soll",
    kind: "Fintech · Relaunch",
    image: "/images/web/soll.webp",
  },
  {
    name: "Coffee store",
    kind: "E-commerce · Food & drink",
    image: "/images/web/kimbo.webp",
  },
  {
    name: "Property developer",
    kind: "Real estate",
    image: "/images/web/property.webp",
  },
];

export const webFit = {
  yes: [
    "You’re a SaaS, app or software company with product–market fit.",
    "You want a site that books demos, not just one that looks good.",
    "Your site is slow, dated or hard for marketing to edit.",
    "You’re at a moment: funding, a rebrand or a new audience.",
  ],
  no: [
    "You need a site live in two weeks.",
    "You only need a one-page template.",
    "You want design only, with no build.",
    "You’re choosing on price alone.",
  ],
};

// TODO before launch: replace the $X,XXX and $XXX placeholders with real prices.
export const webPrices = [
  {
    title: "Marketing site",
    text: "Design, build and launch on the platform that suits your team.",
    price: "$X,XXX",
    unit: "per project",
    chips: ["8–12 weeks", "Fixed price"],
    badge: "Most teams start here",
  },
  {
    title: "Care plan",
    text: "Updates, backups, speed checks and small changes every month.",
    price: "$XXX",
    unit: "/ month",
    chips: ["Monthly", "Speed checks"],
  },
];

export const webTools = [
  "Webflow",
  "WordPress",
  "Next.js",
  "Framer",
  "Shopify",
];

export const webFaqs = [
  {
    question: "How much does a website cost?",
    answer:
      "It depends on page count and integrations. You get a fixed quote after a free discovery call — no hourly surprises.",
  },
  {
    question: "How long does it take?",
    answer:
      "A typical marketing site takes 8–12 weeks from kickoff to launch. Fast feedback and ready content keep it near eight; many integrations or languages push it towards twelve.",
  },
  {
    question: "Will we lose our Google rankings?",
    answer:
      "Protecting them is part of the job. We map and redirect every old URL, keep the pages that already rank, and check rankings for 30 days after launch. Small movements in the first weeks are normal.",
  },
  {
    question: "Webflow, WordPress or headless?",
    answer:
      "Whichever suits the people who will run it. Webflow or Framer for small marketing teams, WordPress for large content libraries, and Next.js when the site needs custom features. We’ll recommend one and explain why.",
  },
  {
    question: "Can our marketing team edit it?",
    answer:
      "Yes. We build reusable blocks, so your team can change copy, swap images and publish new pages without a developer. A handover session is included.",
  },
  {
    question: "Who owns the code and files?",
    answer:
      "You do. The code, design files, content and accounts are yours once the project is paid for, whether or not you take a care plan.",
  },
];
