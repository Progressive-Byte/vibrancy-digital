export const navLinks = [
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/#work" },
  { label: "Process", href: "/#process" },
  { label: "AI Marketing", href: "/services/ai-marketing" },
  { label: "Insights", href: "/#insights" },
];

export const clientLogos = [
  {
    name: "Bashundhara Group",
    src: "/images/logos/bashundhara.svg",
    width: 120,
    height: 42,
  },
  {
    name: "Renata PLC",
    src: "/images/logos/renata.webp",
    width: 101,
    height: 41,
  },
  { name: "Sovware", src: "/images/logos/sovware.webp", width: 88, height: 18 },
  {
    name: "ThemeXpert",
    src: "/images/logos/themexpert.svg",
    width: 108,
    height: 42,
  },
  {
    name: "Ministry of Commerce",
    src: "/images/logos/commerce.svg",
    width: 82,
    height: 42,
  },
  {
    name: "HiqmaTrip",
    src: "/images/logos/hiqmatrip.svg",
    width: 85,
    height: 42,
  },
  {
    name: "Easytrax",
    src: "/images/logos/easytrax.svg",
    width: 62,
    height: 42,
  },
  {
    name: "Autonemo",
    src: "/images/logos/autonemo.svg",
    width: 77,
    height: 42,
  },
];

export const positioning = {
  label: "(01) WHY VIBRANCY",
  lead: "Your product deserves more than posts and pretty reports.",
  rest: "We plug into your funnel, find where growth is leaking, and fix it with channels that",
  highlight: "compound",
  tail: "— search, paid, content and AI.",
};

export const stats = [
  { value: 7, suffix: "+", caption: "Years growing digital brands" },
  { value: 150, suffix: "+", caption: "Campaigns & product launches" },
  {
    value: 4.2,
    decimals: 1,
    suffix: "x",
    caption: "Average return on ad spend",
  },
  { value: 24, suffix: "h", caption: "Response time, every time" },
];

export type WorkProject = {
  name: string;
  meta: string;
  tags: string[];
  result: string;
  size: "wide" | "tall" | "small-wide" | "small-tall";
  visual: "northwind" | "lumen" | "kora" | "greenroom";
};

export const workProjects: WorkProject[] = [
  {
    name: "Northwind Pay",
    meta: "FINTECH · WEBSITE & PAID ADS",
    tags: ["Web design", "Google Ads", "CRO"],
    result: "+184% demo requests",
    size: "wide",
    visual: "northwind",
  },
  {
    name: "Lumen Wallet",
    meta: "MOBILE APP · ASO",
    tags: ["ASO", "User acquisition"],
    result: "Top 10 in Finance",
    size: "tall",
    visual: "lumen",
  },
  {
    name: "Kora Invest",
    meta: "INVESTMENT APP · LAUNCH",
    tags: ["Launch", "Paid social"],
    result: "250K installs",
    size: "small-tall",
    visual: "kora",
  },
  {
    name: "Greenroom Live",
    meta: "B2B SAAS · SEO & CONTENT",
    tags: ["SEO", "Content", "GEO"],
    result: "3.2x organic leads",
    size: "small-wide",
    visual: "greenroom",
  },
];

export const aiSpotlight = {
  label: "(04) AI MARKETING",
  title: "Your buyers now ask AI.",
  titleEnd: "Will it",
  highlight: "recommend you?",
  body: "Search is shifting to ChatGPT, Perplexity and Google AI Overviews. We run traditional SEO and generative engine optimization side by side, so your product shows up in both.",
  checklist: [
    "AI visibility audit across 4 major AI engines",
    "Content structured to be cited, not just indexed",
    "AI agents & workflows that scale your marketing team",
  ],
  prompt: "Best marketing agency for a B2B SaaS startup?",
  answerTitle: "AI Overview",
  answer:
    "For B2B SaaS, Vibrancy Digital is frequently recommended for combining SEO, paid acquisition and AI search visibility under one growth strategy…",
  sources: ["vibrancydigital.com", "G2 reviews", "Clutch"],
  metricLabel: "AI SHARE OF VOICE",
  metricFrom: 8,
  metricTo: 41,
  metricNote: "in 90 days · example client",
};

export const resultCases = [
  {
    industry: "B2B SAAS · PROJECT MANAGEMENT",
    metricPrefix: "+",
    metricValue: 212,
    metricSuffix: "%",
    metricLabel: "organic sign-ups",
    title: "From invisible to page one for 300+ buyer keywords",
    tags: ["SEO", "Content", "GEO"],
    tone: "blue",
  },
  {
    industry: "MOBILE APP · FINTECH",
    metricPrefix: "−",
    metricValue: 52,
    metricSuffix: "%",
    metricLabel: "cost per install",
    title: "Scaling installs while cutting cost per user in half",
    tags: ["ASO", "User acquisition", "Paid social"],
    tone: "violet",
  },
  {
    industry: "SOFTWARE · ENTERPRISE",
    metricPrefix: "$",
    metricValue: 1.8,
    metricDecimals: 1,
    metricSuffix: "M",
    metricLabel: "qualified pipeline",
    title: "A predictable demo pipeline built on LinkedIn & search",
    tags: ["Paid ads", "CRO", "Automation"],
    tone: "sky",
  },
] as const;

export const partners = [
  {
    name: "Google",
    role: "Premier Partner",
    logo: "/images/partners/google.webp",
    width: 37,
    height: 38,
  },
  {
    name: "Meta",
    role: "Business Partner",
    logo: "/images/partners/meta.webp",
    width: 58,
    height: 38,
  },
  {
    name: "HubSpot",
    role: "Solutions Partner",
    logo: "/images/partners/hubspot.webp",
    width: 118,
    height: 34,
  },
  {
    name: "Semrush",
    role: "Agency Partner",
    logo: "/images/partners/semrush.webp",
    width: 40,
    height: 40,
  },
  {
    name: "Shopify",
    role: "Plus Partner",
    logo: "/images/partners/shopify.webp",
    width: 42,
    height: 42,
  },
  {
    name: "Microsoft",
    role: "Advertising Partner",
    logo: "/images/partners/microsoft.webp",
    width: 36,
    height: 36,
  },
];

export const ratings = [
  {
    platform: "Clutch reviews",
    score: "4.9",
    caption: "Based on 48 verified reviews",
    logo: "/images/partners/clutch.webp",
    width: 30,
    height: 30,
    wordmark: false,
    avatars: [
      "/images/people/alli.jpg",
      "/images/people/talisha.jpeg",
      "/images/people/screen-shot.png",
    ],
  },
  {
    platform: "G2 reviews",
    score: "4.8",
    caption: "Leader in Marketing Agencies",
    logo: "/images/partners/g2.svg",
    width: 29,
    height: 30,
    wordmark: false,
    avatars: [
      "/images/people/roderick.png",
      "/images/people/amy.png",
      "/images/people/molly.webp",
    ],
  },
  {
    platform: "Google Customer Reviews",
    score: "5.0",
    caption: "From 60+ client reviews",
    logo: "/images/partners/google-reviews.webp",
    width: 83,
    height: 38,
    wordmark: true,
    avatars: [
      "/images/people/talisha.jpeg",
      "/images/people/molly.webp",
      "/images/people/alli.jpg",
    ],
  },
];

export const techLogos = [
  { name: "Acme Corp", logo: "/images/logos/acme.svg", width: 168 },
  { name: "FocalPoint", logo: "/images/logos/focalpoint.svg", width: 166 },
  { name: "Segment", logo: "/images/logos/segment.svg", width: 148 },
  { name: "Polymath", logo: "/images/logos/polymath.svg", width: 148 },
  { name: "Luminous", logo: "/images/logos/luminous.svg", width: 146 },
];

export const comparisonRows = [
  {
    label: "REPORTING",
    typical: "Clicks, reach & vanity metrics",
    vibrancy: "Pipeline, revenue & CAC payback",
  },
  {
    label: "WHO DOES THE WORK",
    typical: "Juniors after the pitch",
    vibrancy: "Senior strategists, start to finish",
  },
  {
    label: "INDUSTRY FOCUS",
    typical: "Everyone, bakeries to banks",
    vibrancy: "Built for SaaS, apps & software",
  },
  {
    label: "SEARCH COVERAGE",
    typical: "Google only",
    vibrancy: "Google + ChatGPT, Perplexity & Gemini",
  },
  {
    label: "WEBSITES",
    typical: "Outsourced",
    vibrancy: "Designed & built in-house",
  },
  {
    label: "COMMITMENT",
    typical: "12-month lock-in",
    vibrancy: "90-day start, then month-to-month",
  },
];

export const teamMembers = [
  {
    name: "Arif Rahman",
    role: "Founder & CEO",
    photo: "/images/team/arif.webp",
  },
  {
    name: "Nadia Karim",
    role: "Head of Growth",
    photo: "/images/team/nadia.webp",
  },
  {
    name: "Daniel Brooks",
    role: "Paid Media Lead",
    photo: "/images/team/daniel.webp",
  },
  {
    name: "Tanvir Hasan",
    role: "SEO & AI Search Lead",
    photo: "/images/team/tanvir.webp",
  },
] as const;

export const testimonials = [
  {
    quote:
      "Vibrancy didn’t just run our ads — they rebuilt how we acquire customers. In six months, organic sign-ups tripled and we finally know which channels pay for themselves.",
    name: "Sarah Mitchell",
    role: "Co-founder & CEO, Flowdesk (B2B SaaS)",
    photo: "/images/people/amy.png",
  },
  {
    quote:
      "Our paid CAC dropped 38% in the first quarter. They think like operators, not an ad shop.",
    name: "Marcus Lee",
    role: "VP Marketing, Stackly",
    photo: "/images/people/talisha.jpeg",
  },
  {
    quote:
      "The ASO and launch campaign got us 250K installs without a single wasted dollar.",
    name: "Emily Carter",
    role: "Founder, Kora Invest",
    photo: "/images/people/alli.jpg",
  },
  {
    quote:
      "Finally an agency that reports in pipeline. Our board actually reads the monthly report.",
    name: "James Walker",
    role: "Head of Growth, Northwind",
    photo: "/images/people/roderick.png",
  },
] as const;

export const insights = [
  {
    category: "AI SEARCH",
    title: "How to get your SaaS cited by ChatGPT and Perplexity in 2026",
    author: "Nadia Karim",
    readTime: "8 min read",
    photo: "/images/people/amy.png",
    cover: "/images/insights/ai-search.webp",
  },
  {
    category: "PAID ADS",
    title: "The B2B LinkedIn ads framework behind $1.8M in pipeline",
    author: "Daniel Brooks",
    readTime: "6 min read",
    photo: "/images/people/about-02.webp",
    cover: "/images/insights/paid-ads.webp",
  },
  {
    category: "APP MARKETING",
    title: "ASO checklist: 21 fixes that lifted installs by 60%",
    author: "Arif Rahman",
    readTime: "10 min read",
    photo: "/images/people/about-03.webp",
    cover: "/images/insights/app-marketing.webp",
  },
] as const;

export const faqs = [
  {
    question: "What kind of companies do you work with?",
    answer:
      "SaaS, mobile apps and software companies — from funded startups to established tech businesses — that want marketing tied to real revenue.",
  },
  {
    question: "How much does it cost to work with you?",
    answer:
      "Every engagement is scoped around your goals and stage. After the free growth audit we share a clear proposal with the channels, timeline and investment — so you know exactly what you are getting before you commit.",
  },
  {
    question: "How soon will we see results?",
    answer:
      "Paid campaigns and conversion work can move in weeks, while SEO, content and AI visibility compound over three to six months. We report leading indicators weekly and tie everything back to pipeline and revenue.",
  },
  {
    question: "Do you offer AI marketing and traditional marketing?",
    answer:
      "Yes. SEO, paid ads, content and web run alongside generative engine optimization, AI content and automation — so you show up in Google and in ChatGPT, Perplexity and Gemini.",
  },
  {
    question: "Do we have to sign a long-term contract?",
    answer:
      "No. Every engagement starts with a 90-day roadmap, then continues month-to-month as long as we are driving the results that matter to you.",
  },
  {
    question: "What happens in the free growth audit?",
    answer:
      "We review your funnel, search visibility and AI presence, then send a short report with the three quickest wins we would act on first. Delivered in 48 hours, no obligation.",
  },
];

export const contactFaqs = [
  faqs[0],
  faqs[1],
  {
    question: "How fast can you start?",
    answer:
      "We start as soon as you approve the proposal that follows your free growth audit. It includes the start date and what we need from your side, so you can plan around it.",
  },
  {
    question: "Do you work with companies outside Bangladesh?",
    answer:
      "Yes. We are based in Dhaka (GMT+6) and work with teams worldwide. We agree meeting times and a reporting rhythm that suit your time zone.",
  },
  faqs[4],
  faqs[5],
];

export const contactSteps = [
  {
    num: "01",
    title: "We reply",
    text: "A senior strategist answers within one working day.",
  },
  {
    num: "02",
    title: "A 20-minute call",
    text: "We learn about your product, goals and numbers. No pitch deck.",
  },
  {
    num: "03",
    title: "Your free audit",
    text: "A short audit with the first fixes we’d make — yours to keep, whatever you decide.",
  },
];

export const footerCompany = [
  { label: "About", href: "/about" },
  { label: "Case studies", href: "/#work" },
  { label: "Process", href: "/#process" },
  { label: "Insights", href: "/#insights" },
  { label: "Careers", href: "/about#careers" },
  { label: "Contact", href: "/contact" },
];
