/** Copy and example data for /services/marketing-automation. */

/** How the client's product is sold. Switches the hero workflow and the map. */
export type Motion = "sales" | "product";

export type Workflow = {
  trigger: string;
  wait: string;
  check: string;
  yes: { kind: string; title: string };
  no: { kind: string; title: string };
  goal: string;
};

export const automationWorkflows: Record<Motion, Workflow> = {
  product: {
    trigger: "Trial started",
    wait: "Wait 1 day",
    check: "Used the key feature?",
    yes: { kind: "Email", title: "Next-step tips" },
    no: { kind: "Email + in-app", title: "Nudge and guide" },
    goal: "Converted to paid",
  },
  sales: {
    trigger: "Demo requested",
    wait: "Wait 1 hour",
    check: "Lead score above 60?",
    yes: { kind: "Sales", title: "Assign to a rep" },
    no: { kind: "Email", title: "Nurture series" },
    goal: "Meeting booked",
  },
};

export type Stage = { name: string; kpi: string; goal: string; play: string };

export const automationStages: Record<Motion, Stage[]> = {
  product: [
    {
      name: "Sign up",
      kpi: "Activation rate",
      goal: "New user finishes setup",
      play: "Welcome emails that follow what the user has and hasn’t done yet",
    },
    {
      name: "Activate",
      kpi: "Day-7 active",
      goal: "User reaches the first real result",
      play: "Email and in-app nudges towards the one feature that matters most",
    },
    {
      name: "Convert",
      kpi: "Trial-to-paid",
      goal: "Trial turns into a paid plan",
      play: "Usage-based upgrade emails, sent when users hit the limit",
    },
    {
      name: "Expand",
      kpi: "Expansion revenue",
      goal: "Account adds seats or moves up a plan",
      play: "Upgrade prompts when a team outgrows its current plan",
    },
    {
      name: "Win back",
      kpi: "Revenue recovered",
      goal: "Failed payments and lapsed users return",
      play: "Payment reminders first, then a short what’s-new series",
    },
  ],
  sales: [
    {
      name: "Capture",
      kpi: "Lead-to-qualified",
      goal: "New lead lands in the CRM, complete",
      play: "Forms that fill in company data and send the right first email",
    },
    {
      name: "Qualify",
      kpi: "Meetings booked",
      goal: "Good-fit lead agrees to a call",
      play: "Lead scoring that alerts a rep as soon as someone is ready",
    },
    {
      name: "Close",
      kpi: "Win rate",
      goal: "Open deal becomes a customer",
      play: "Follow-up tasks and case studies matched to the deal stage",
    },
    {
      name: "Expand",
      kpi: "Expansion revenue",
      goal: "Customer renews and buys more",
      play: "Renewal reminders and usage reports, sent to the account owner",
    },
    {
      name: "Win back",
      kpi: "Revenue recovered",
      goal: "Lost deal or customer reopens the talk",
      play: "A check-in timed to the end of their next contract",
    },
  ],
};

export type NodeColor = "violet" | "amber" | "cyan" | "green" | "blue";

export const automationInputs: { name: string; color: NodeColor }[] = [
  { name: "Product events", color: "violet" },
  { name: "Billing", color: "amber" },
  { name: "Website & forms", color: "cyan" },
];

export const automationOutputs: { name: string; color: NodeColor }[] = [
  { name: "Onboarding & trial emails", color: "green" },
  { name: "Sales handoff", color: "blue" },
  { name: "Failed-payment recovery", color: "amber" },
  { name: "Upgrade & win-back", color: "violet" },
];

export const automationSteps = [
  {
    when: "Week 1",
    title: "Audit",
    text: "We review your portal and every live workflow.",
    image: "/images/automation/step-audit.webp",
  },
  {
    when: "Weeks 2–3",
    title: "Clean data",
    text: "Fields and stages you can trust in reports.",
    image: "/images/automation/step-data.webp",
  },
  {
    when: "Weeks 4–6",
    title: "Build",
    text: "Onboarding, trial and handoff flows go live.",
    image: "/images/automation/step-build.webp",
  },
  {
    when: "Month 2 →",
    title: "Improve",
    text: "A/B tests every month, reported in revenue.",
    image: "/images/automation/step-improve.webp",
  },
];

// TODO before launch: replace the $X,XXX placeholders with real prices.
export const automationModels = [
  {
    id: "audit",
    title: "Audit & fix",
    text: "A one-off review with the five fixes worth the most.",
    price: "$X,XXX",
    unit: "one-off",
    chips: ["One-off", "2 weeks"],
    badge: "Most teams start here",
  },
  {
    id: "build",
    title: "Build",
    text: "We design and build your core lifecycle flows.",
    price: "$X,XXX",
    unit: "per project",
    chips: ["Project", "4–6 weeks"],
  },
  {
    id: "run",
    title: "Run",
    text: "We run and improve your lifecycle, every month.",
    price: "$X,XXX",
    unit: "per month",
    chips: ["Monthly", "Reporting"],
  },
  {
    id: "migrate",
    title: "Migrate",
    text: "Switching to HubSpot or Customer.io? We move you without losing data.",
    price: "$X,XXX",
    unit: "per project",
    chips: ["Project", "Parallel run"],
  },
];

export const automationTools = [
  "HubSpot",
  "Customer.io",
  "Braze",
  "Segment",
  "Salesforce",
];

export const automationFaqs = [
  {
    question: "HubSpot or Customer.io — which should we use?",
    answer:
      "HubSpot suits sales-led teams that live in a CRM. Customer.io suits product-led apps that trigger on in-product events. Some teams need both — we’ll tell you honestly which fits.",
  },
  {
    question: "Can you work in our existing portal?",
    answer:
      "Yes, that’s how most projects start. We review what is already live, keep what works, and build new flows next to it so nothing stops while we work.",
  },
  {
    question: "How long until it’s live?",
    answer:
      "Your first flows go live in weeks four to six: one week to audit, two to clean the data, then the build. A platform migration adds time, because both systems run side by side first.",
  },
  {
    question: "Is our data safe during a migration?",
    answer:
      "Yes. We export a full backup first, then run the old and new systems side by side. The old one switches off only after contacts, emails and reports match.",
  },
  {
    question: "Who writes the emails?",
    answer:
      "We do. We draft every email in your voice and you approve them before anything is sent. If you have your own writers, we brief them instead.",
  },
  {
    question: "Do we need engineers?",
    answer:
      "Only for a small part. Your developers may need to send product events to the platform. We write the spec for them, and handle everything inside HubSpot or Customer.io.",
  },
];
