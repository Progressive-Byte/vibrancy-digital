/** Copy and example data for /services/saas-app-marketing. */

/** Example funnel: how many of 1,000 store visitors reach each stage. */
/** bar: width in percent of the phone version's bars, eased so the last one shows. */
export const saasFunnel = [
  { count: 1000, bar: 100, name: "Store visit" },
  { count: 280, bar: 59, name: "Install" },
  { count: 90, bar: 37, name: "Active on day 7", leak: true },
  { count: 9, bar: 14, name: "Subscribed" },
];

export const saasServices = [
  {
    stage: "Discover",
    title: "App store optimization",
    text: "Rank for the right words, and turn store visits into installs.",
    moves: "Store page → install",
    image: "/images/saas/aso.webp",
  },
  {
    stage: "Discover",
    title: "Search ads for apps",
    text: "Apple Search Ads and Google App campaigns, bid to payback.",
    moves: "Cost per install",
    image: "/images/saas/search-ads.webp",
  },
  {
    stage: "Discover",
    title: "Paid social & creative",
    text: "Meta and TikTok, with fresh creative tested every week.",
    moves: "Cost per install",
    image: "/images/saas/paid-social.webp",
  },
  {
    stage: "Discover",
    title: "SaaS search & landing pages",
    text: "Google and LinkedIn ads that land on pages built to convert.",
    moves: "Cost per trial",
    image: "/images/saas/landing.webp",
  },
  {
    stage: "Activate",
    title: "Onboarding & activation",
    text: "First-session flows that get new users to value in week one.",
    moves: "Day-7 active users",
    image: "/images/saas/onboarding.webp",
  },
  {
    stage: "Convert",
    title: "Paywall & pricing",
    text: "Price, trial and paywall tests that turn users into revenue.",
    moves: "Trial-to-paid",
    image: "/images/saas/paywall.webp",
  },
];

/** The redesigned store screenshots, next to the raw ones they replace. */
export const storeShots = [
  {
    before: "/images/saas/raw-1.webp",
    after: "/images/saas/screen-1.webp",
    title: ["Earn rewards", "as you spend"],
    background: "linear-gradient(146deg, #5b3ff0, #8f7cff 77%)",
  },
  {
    before: "/images/saas/raw-2.webp",
    after: "/images/saas/screen-2.webp",
    title: ["Claim free coins", "in one tap"],
    background: "linear-gradient(146deg, #2f5bff, #6e9bff 77%)",
  },
  {
    before: "/images/saas/raw-3.webp",
    after: "/images/saas/screen-3.webp",
    title: ["Every balance,", "one wallet"],
    background: "linear-gradient(146deg, #3a2bd8, #2f8cff 77%)",
  },
];

export const storeChanges = [
  {
    title: "Benefit in the first screenshot",
    text: "Most people never swipe past it, so it has to sell.",
  },
  {
    title: "One idea per screenshot",
    text: "Short, big words that read at thumbnail size.",
  },
  {
    title: "Every change A/B tested",
    text: "Store experiments prove it before it goes live.",
  },
];

/** `spend` is the drawn bar height in px. */
export const saasPhases = [
  {
    when: "Weeks 1–2",
    title: "Audit",
    text: "Find where users leak, store to paywall.",
    tag: "3 leaks found",
    tone: "is-bad",
    spend: 34,
    leaking: true,
  },
  {
    when: "Month 1",
    title: "Fix",
    text: "Store listing, tracking and onboarding first.",
    tag: "✓ Leaks fixed",
    tone: "is-good",
    spend: 34,
  },
  {
    when: "Month 2",
    title: "Scale",
    text: "Budget moves to what pays back fastest.",
    tag: "Spend ↑",
    spend: 112,
  },
  {
    when: "Month 3 →",
    title: "Optimise",
    text: "Pricing, paywall and retention tests.",
    tag: "Payback ↓",
    spend: 160,
  },
];

// TODO before launch: replace the $X,XXX and X% placeholders with real prices.
export const saasPrices = [
  {
    title: "Store & funnel audit",
    text: "Your store listing, funnel and tracking, checked in two weeks.",
    price: "$X,XXX",
    unit: "one-off",
    chips: ["One-off", "2 weeks"],
    badge: "Most teams start here",
  },
  {
    title: "Growth retainer",
    text: "ASO, paid acquisition and onboarding, run as one team.",
    price: "$X,XXX",
    unit: "/ month",
    chips: ["Monthly", "Media from $10k"],
  },
  {
    title: "Retainer + share",
    text: "A lower retainer plus a share of ad spend, for larger budgets.",
    price: "X%",
    unit: "of ad spend",
    chips: ["Larger budgets", "Quarterly review"],
  },
];

export const saasTools = [
  "Apple Search Ads",
  "Google App Campaigns",
  "Meta",
  "TikTok",
  "AppsFlyer",
  "RevenueCat",
];

export const saasFaqs = [
  {
    question: "How fast does ASO work on iOS vs Google Play?",
    answer:
      "Google Play usually responds in 2–4 weeks because changes are picked up quickly. iOS is slower: metadata only updates with an app release, so plan on 4–8 weeks to see the full effect.",
  },
  {
    question: "Is there a minimum media budget?",
    answer:
      "For paid acquisition, plan on media from $10k a month. Below that, tests take too long to give a clear answer, so we’d start with your store listing and onboarding instead.",
  },
  {
    question: "Won’t paid ads just take installs we’d get anyway?",
    answer:
      "Some can, especially ads on your own brand name. So we test it: pause or hold back spend, watch what happens to organic installs, and keep only the campaigns that add new users.",
  },
  {
    question: "How do you measure installs after Apple’s privacy changes?",
    answer:
      "We combine Apple’s own privacy-safe ad reports with your attribution tool and your subscription data. No single source is complete, so we judge campaigns on blended cost and payback, not on one dashboard.",
  },
  {
    question: "We haven’t launched yet. Can you help?",
    answer:
      "Yes, with your store listing, tracking and onboarding, so they’re ready on day one. We’d hold off on larger ad budgets until real users show us that people stay.",
  },
  {
    question: "Can we hire you for ASO only?",
    answer:
      "Yes. Start with the store and funnel audit, and we’ll quote ASO on its own. If the audit shows a bigger leak further down the funnel, we’ll tell you.",
  },
];
