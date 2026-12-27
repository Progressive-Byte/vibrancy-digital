/** Copy and example data for /services/seo. */

export const seoIncluded = [
  {
    num: "01",
    title: "Technical foundation",
    text: "Fixed by our own developers.",
    image: "/images/seo/technical.webp",
  },
  {
    num: "02",
    title: "Buyer pages",
    text: "What people read before they buy.",
    image: "/images/seo/pages.webp",
  },
  {
    num: "03",
    title: "Authority",
    text: "Mentions on sites buyers trust.",
    image: "/images/seo/authority.webp",
  },
  {
    num: "04",
    title: "AI visibility",
    text: "So AI tools name and cite you.",
    image: "/images/seo/ai.webp",
  },
];

export const seoPriorities = [
  { title: "/vs/rival comparison page", score: 92, first: true },
  { title: "Fix indexing on /integrations", score: 84 },
  { title: "Use-case page: field service teams", score: 71 },
];

/** Demos per month in the sample report, November to October. */
export const seoReportMonths = [
  { label: "Nov", demos: 14 },
  { label: "", demos: 16 },
  { label: "", demos: 15 },
  { label: "Feb", demos: 19 },
  { label: "", demos: 21 },
  { label: "", demos: 20 },
  { label: "May", demos: 24 },
  { label: "", demos: 26 },
  { label: "", demos: 25 },
  { label: "Aug", demos: 29 },
  { label: "", demos: 33 },
  { label: "Oct", demos: 37 },
];

export const seoReportStats = [
  { label: "Trials from search", value: "142", delta: "+18%", up: true },
  { label: "AI answers naming you", value: "64", delta: "+31%", up: true },
  { label: "Pages and fixes shipped", value: "9", delta: "this month" },
];

export const seoTimeline = [
  {
    when: "Month 1",
    title: "Audit",
    text: "Technical crawl and a ranked roadmap.",
  },
  {
    when: "Months 2–3",
    title: "Fix & build",
    text: "Dev fixes ship while first buyer pages go live.",
  },
  {
    when: "Months 4–6",
    title: "Compound",
    text: "More pages, links and AI visibility work.",
  },
  {
    when: "Every month",
    title: "Report",
    text: "Trials, demos, AI citations — and what’s next.",
  },
];

// TODO before launch: replace the $X,XXX placeholders with real prices.
export const seoPrices = [
  {
    title: "SEO audit",
    text: "Crawl, rival gaps and a ranked fix list in two weeks.",
    price: "$X,XXX",
    unit: "one-off",
    chips: ["One-off", "2 weeks"],
    badge: "Most teams start here",
  },
  {
    title: "Monthly SEO",
    text: "Fixes built by our developers, buyer pages and a monthly report.",
    price: "$X,XXX",
    unit: "/ month",
    chips: ["3-month minimum", "Monthly report"],
  },
];

export const seoTools = [
  "Google Search Console",
  "GA4",
  "Ahrefs",
  "Semrush",
  "Screaming Frog",
];

export const seoFaqs = [
  {
    question: "How long until we see results?",
    answer:
      "Usually 3–6 months before trials and demos move. Technical fixes and comparison pages tend to show first; programmatic pages and links compound after that.",
  },
  {
    question: "Can you guarantee rankings?",
    answer:
      "No, and nobody honestly can. Google decides who ranks. We promise the work, a clear order of priorities and honest reports on what it brought in.",
  },
  {
    question: "What’s the difference between SEO and GEO?",
    answer:
      "SEO helps your pages rank in Google. GEO (generative engine optimization) helps AI tools such as ChatGPT, Perplexity and Google’s AI Overviews name and cite you. They share the same foundation, so we run them together.",
  },
  {
    question: "Do you build the fixes, or just advise?",
    answer:
      "We build them. Our own developers ship the technical fixes and new pages, so the plan doesn’t sit in a document waiting for your team.",
  },
  {
    question: "Can you protect rankings during a migration?",
    answer:
      "We plan for it before anything moves: a full crawl, a redirect map, and checks before and after launch. Some movement is normal after a relaunch, and the plan is there to keep it small and short.",
  },
  {
    question: "Is the audit ours to keep?",
    answer:
      "Yes. The findings and the ranked fix list are yours, whether or not you go on to work with us.",
  },
];
