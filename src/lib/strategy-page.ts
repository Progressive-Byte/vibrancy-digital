/** Copy and example data for /services/digital-marketing-strategy. */

/** Funnel page of the sample plan. `bar` is the drawn width in px. */
export const planFunnel = [
  { name: "Visitors", count: 12400, bar: 250 },
  { name: "Sign-ups", count: 1860, bar: 155 },
  { name: "Activated", count: 690, bar: 100, leak: true },
  { name: "Paid", count: 118, bar: 45 },
];

export const planContents = [
  { page: "P.03", title: "Funnel audit", text: "Where money leaks" },
  { page: "P.07", title: "Activation plan", text: "Where users drop off" },
  {
    page: "P.08",
    title: "Budget scenarios",
    text: "Where the next dollar goes",
  },
  { page: "P.11", title: "Measurement", text: "What we report" },
  { page: "P.12", title: "90-day roadmap", text: "What ships first" },
];

export const strategyMoves = [
  {
    when: "Weeks 1–3",
    title: "Fix trial onboarding emails",
    text: "Half of new trials never finish setup.",
    impact: 5,
    effort: 1,
  },
  {
    when: "Weeks 3–8",
    title: "Comparison pages vs your rivals",
    text: "Buyers compare before they book a demo.",
    impact: 4,
    effort: 2,
  },
  {
    when: "Weeks 4–12",
    title: "Get cited in AI answers",
    text: "ChatGPT names two rivals, not you.",
    impact: 4,
    effort: 3,
  },
];

export const strategySteps = [
  {
    when: "Weeks 1–2",
    title: "Audit",
    text: "Your data, your team and a few customer calls.",
    image: "/images/steps/audit.webp",
  },
  {
    when: "End of week 2",
    title: "Plan",
    text: "We walk you through it and agree what ships first.",
    image: "/images/steps/plan.webp",
  },
  {
    when: "Weeks 3–12",
    title: "Execute",
    text: "Three monthly sprints on the biggest wins.",
    image: "/images/steps/execute.webp",
  },
  {
    when: "Day 90 →",
    title: "Review",
    text: "Re-score against real results, then keep going.",
    image: "/images/steps/review.webp",
  },
];

export const strategyOptions = [
  {
    name: "First marketing hire",
    time: "3–6 months to ramp",
    who: "One generalist",
    commitment: "Salary + equity",
  },
  {
    name: "Generalist agency",
    time: "4–6 weeks, after the pitch",
    who: "Juniors, after the pitch",
    commitment: "12-month retainer",
  },
  {
    name: "Vibrancy Digital",
    time: "2 weeks",
    who: "A senior strategist",
    commitment: "90 days, then monthly",
    us: true,
  },
];

export const strategyFit = {
  yes: [
    "You’re a SaaS, app or software company with product–market fit.",
    "You’re spending on marketing and can’t say what’s working.",
    "Your board or investors want a plan you can defend.",
    "You want a plan you can run — with or without us.",
  ],
  no: [
    "You’re pre-product and need a launch, not a plan.",
    "You want guaranteed rankings or follower counts.",
    "You need a one-off campaign, not a system.",
    "You’re choosing on price alone.",
  ],
};

// TODO before launch: replace the $X,XXX placeholders with real prices.
export const strategyPrices = [
  {
    title: "Growth plan",
    text: "Your full plan, built on your funnel data and delivered in two weeks.",
    price: "$X,XXX",
    unit: "one-off",
    chips: ["Fixed fee", "2 weeks"],
    badge: "Most teams start here",
  },
  {
    title: "Plan + execution",
    text: "We build the plan, then run it with your team every month.",
    price: "$X,XXX",
    unit: "/ month",
    chips: ["Monthly", "3-month start"],
  },
];

export const strategyFaqs = [
  {
    question: "Is the growth audit really free — or a sales call?",
    answer:
      "Free, and it’s a diagnostic, not a pitch. A senior strategist reviews your funnel, channels and AI visibility, and you keep the findings whether or not we work together.",
  },
  {
    question: "What exactly is in the growth plan?",
    answer:
      "A funnel audit, an activation plan, budget scenarios, a measurement plan and a 90-day roadmap, with the moves ranked by impact and effort so you know what ships first.",
  },
  {
    question: "How long does it take, and how much of our time?",
    answer:
      "The plan is ready at the end of week 2. We need about 3 hours from your team in week 1, then around 30 minutes a week.",
  },
  {
    question: "Do you only plan, or do you execute too?",
    answer:
      "Both. You can take the plan and run it yourselves, or have us run it with your team in monthly sprints.",
  },
  {
    question: "Can you work with our in-house team or current agency?",
    answer:
      "Yes. The plan sets out what ships and in what order, so your team, your agency or ours can each take the parts they’re best placed to do.",
  },
  {
    question: "How is strategy work priced?",
    answer:
      "The growth plan is a fixed, one-off fee. If you want us to run it too, that’s a monthly fee with a 3-month start. Your quote comes with the free growth audit.",
  },
];
