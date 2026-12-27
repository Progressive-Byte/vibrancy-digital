/** Copy and example data for /services/ai-marketing. */

export const aiShortlist = [
  { name: "Acme", text: "Works fully offline, built for crews on site." },
  { name: "Rival", text: "Strong reporting, needs a constant connection." },
  { name: "Other Co.", text: "Low cost, fewer field features." },
];

export const geoIs = [
  "Making you easy for AI tools to understand and quote.",
  "Earning mentions on sites AI tools trust.",
  "Tracking how often you’re named, across many questions.",
  "A long game that builds on good SEO.",
];

export const geoIsnt = [
  "A trick to make AI say what you want.",
  "Guaranteed mentions in every answer.",
  "A replacement for SEO.",
  "One lucky screenshot passed off as proof.",
];

/** Sample visibility scores, out of 100. */
export const aiScores = [
  { name: "Acme (you)", score: 31 },
  { name: "Rival", score: 58 },
  { name: "Other Co.", score: 44 },
];

/** Share of each part of the score, in percent. Adds up to 100. */
export const aiWeights = [
  { name: "Named in the answer", weight: 40, color: "#2f5bff" },
  { name: "Position in the answer", weight: 25, color: "#5c7cff" },
  { name: "Links to your site", weight: 20, color: "#19a7f0" },
  { name: "Facts are correct", weight: 15, color: "#9db0ff" },
];

export const aiSteps = [
  {
    when: "Weeks 1–2",
    title: "Audit",
    text: "50 buyer questions, scored against your rivals.",
    image: "/images/ai/step-audit.webp",
  },
  {
    when: "Weeks 3–6",
    title: "Fix",
    text: "Correct what AI gets wrong. Publish citable answers.",
    image: "/images/ai/step-fix.webp",
  },
  {
    when: "Weeks 7–12",
    title: "Earn",
    text: "Mentions on sites AI tools trust.",
    image: "/images/ai/step-earn.webp",
  },
  {
    when: "Every month",
    title: "Re-score",
    text: "Same questions, so you see the real trend.",
    image: "/images/ai/step-rescore.webp",
  },
];

// TODO before launch: replace the $X,XXX placeholders with real prices.
export const aiPrices = [
  {
    title: "AI visibility audit",
    text: "How often AI names you and your rivals, across 50 buyer questions.",
    price: "$X,XXX",
    unit: "one-off",
    chips: ["One-off", "2 weeks"],
    badge: "Most teams start here",
  },
  {
    title: "Monthly GEO",
    text: "Content, mentions and tracking that grow your share of AI answers.",
    price: "$X,XXX",
    unit: "/ month",
    chips: ["Monthly", "Scorecard"],
  },
];

export const aiTools = [
  "ChatGPT",
  "Perplexity",
  "Google AI Overviews",
  "Gemini",
  "Claude",
  "Copilot",
];

export const aiFaqs = [
  {
    question: "Isn’t GEO just SEO with a new name?",
    answer:
      "They overlap, and good SEO helps. But AI tools choose sources differently — they favour clear answers, comparisons and mentions on trusted sites. GEO adds that work and measures it in AI answers, not rankings.",
  },
  {
    question: "Can you guarantee we’ll be mentioned?",
    answer:
      "No, and nobody honestly can. Answers change between sessions and tools. What we can do is improve your chances and show you the trend over many questions, scored the same way every month.",
  },
  {
    question: "How do you measure it?",
    answer:
      "We ask the main AI tools the same 50 buyer questions every month and score four things: whether you’re named (40%), where you appear (25%), links to your site (20%) and correct facts (15%).",
  },
  {
    question: "Which AI tools do you track?",
    answer:
      "ChatGPT, Perplexity, Google AI Overviews, Gemini, Claude and Copilot. If your buyers mostly use one or two of them, we focus the work there first.",
  },
  {
    question: "AI says wrong things about us. Can you fix it?",
    answer:
      "Often, yes. We find where the wrong fact comes from, correct it on your site and ask other sites to update theirs. AI tools then need time to pick up the change, so we keep checking the answer.",
  },
  {
    question: "Who approves what the agents do?",
    answer:
      "You do, or someone you choose. Agents research and draft, then stop and wait. Nothing is published, sent or changed until a person says yes.",
  },
];
