/** Copy and example data for /services/content-marketing. */

/** In-house writer, content agency, Vibrancy Digital. */
export const contentCompare = [
  {
    label: "Who writes",
    writer: "One generalist",
    agency: "Freelancers you never meet",
    us: "Specialists + your experts",
  },
  {
    label: "What gets written",
    writer: "Whatever is urgent",
    agency: "High-volume keywords",
    us: "Pages closest to a sign-up",
  },
  {
    label: "AI use",
    writer: "Varies",
    agency: "Often AI-drafted",
    us: "Research only — people write",
  },
  {
    label: "Measured by",
    writer: "Output",
    agency: "Traffic",
    us: "Sign-ups and demos",
  },
];

/** Furthest from a sign-up first. `cover` is the picture height in px. */
export const contentTypes = [
  {
    stage: "Learn",
    title: "Thought leadership",
    text: "Founder and expert views",
    image: "/images/content/thought.webp",
    cover: 110,
  },
  {
    stage: "Consider",
    title: "Tutorials",
    text: "The product solving it",
    image: "/images/content/tutorials.webp",
    cover: 140,
  },
  {
    stage: "Consider",
    title: "Use-case pages",
    text: "One page per job and team",
    image: "/images/content/usecase.webp",
    cover: 170,
  },
  {
    stage: "Decide",
    title: "Comparison pages",
    text: "You vs each rival",
    image: "/images/content/compare.webp",
    cover: 200,
    first: true,
  },
  {
    stage: "Buy",
    title: "Sales enablement",
    text: "Pages your sales team sends",
    image: "/images/content/sales.webp",
    cover: 230,
    first: true,
  },
];

/** Example pieces for a fictional product, each with its brief. */
export const contentPieces = [
  {
    kind: "Comparison",
    title: "Acme vs Rival for offline field teams",
    image: "/images/content/piece-comparison.webp",
    number: "#047",
    audience: "Ops managers at field-service firms",
    angle: "Offline-first is the deciding factor",
    expert: "Head of Product, 30-min call",
    words: "1,800 words",
    outline: [
      "What a lost signal costs a field team",
      "How each product works offline",
      "Price, setup and switching",
      "Which one fits your team",
    ],
  },
  {
    kind: "Use case",
    title: "Project tracking for construction crews",
    image: "/images/content/piece-use-case.webp",
    number: "#052",
    audience: "Site managers running several crews",
    angle: "One list the office and the site both trust",
    expert: "Customer success lead, 30-min call",
    words: "1,400 words",
    outline: [
      "Why spreadsheets fail on site",
      "A day on site with Acme",
      "Setting up your first project",
      "What crews ask before they switch",
    ],
  },
  {
    kind: "Thought leadership",
    title: "Why we stopped building for the office",
    image: "/images/content/piece-thought.webp",
    number: "#058",
    audience: "Founders building for deskless teams",
    angle: "Most software forgets who does the work",
    expert: "Founder, 30-min call",
    words: "1,200 words",
    outline: [
      "The customer call that changed our plan",
      "What we removed from the product",
      "What it cost us, and what it won",
      "Advice for other founders",
    ],
  },
];

// TODO before launch: replace the $X,XXX placeholders with real prices.
export const contentPrices = [
  {
    title: "Single pieces",
    text: "One expert-led piece: interview, draft, edit and distribution.",
    price: "$X,XXX",
    unit: "per piece",
    chips: ["Per piece", "2–3 weeks"],
  },
  {
    title: "Monthly program",
    text: "Four pieces a month, plus a quarterly refresh of what’s live.",
    price: "$X,XXX",
    unit: "/ month",
    chips: ["4 pieces", "Refreshes"],
    badge: "Most teams start here",
  },
];

export const contentFaqs = [
  {
    question: "Who writes — and do you interview our team?",
    answer:
      "Specialist B2B writers matched to your space. Every piece starts with a 30-minute interview with someone on your team, so the ideas are yours and the writing is ours.",
  },
  {
    question: "Do you use AI to write?",
    answer:
      "No. We use AI for research: finding questions buyers ask, checking competitors and sorting transcripts. A person writes every sentence, and a second person edits it.",
  },
  {
    question: "How do you keep our voice?",
    answer:
      "Most of it comes from the interview, because we write from your experts’ own words. We also keep a short voice guide for your team and update it after each review round.",
  },
  {
    question: "How many pieces a month?",
    answer:
      "Four on the monthly program, plus a quarterly refresh of what’s already live. If you’d like to try us first, start with a single piece.",
  },
  {
    question: "Should we refresh old posts or write new ones?",
    answer:
      "Usually both. Pages that already get some traffic are often the quickest win, so the free audit looks at those first and tells you which to refresh, merge or leave alone.",
  },
  {
    question: "How soon will we see sign-ups?",
    answer:
      "Comparison and use-case pages can bring sign-ups early, because your sales team can send them the day they go live. Search takes longer: plan on three to six months for a steady flow.",
  },
];
