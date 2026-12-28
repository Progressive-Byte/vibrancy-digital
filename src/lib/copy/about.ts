import { agencyReport, vibrancyReport } from "../about-page";
import { fixed } from "./define";
import { homeCopy } from "./home";

const description =
  "Vibrancy Digital is a growth marketing agency for SaaS, app and software companies. Strategy, content, SEO, web, automation and AI — run by one senior team and reported in pipeline.";

export const aboutCopy = {
  hero: {
    eyebrow: "About Vibrancy Digital",
    title: "Only software.",
    highlight: "Only senior people.",
    lead: description,
    cta: "Book a call",
    secondary: "Meet the team",
    checks: [
      "Based in Dhaka, working worldwide",
      "Every account led by a senior",
    ],
  },
  story: {
    label: "Why we exist",
    title: "Generalists market",
    highlight: "bakeries and banks.",
    strong:
      "Software teams kept getting monthly decks full of clicks — and still couldn’t say where their customers came from.",
    text: "So we built the opposite: one senior team, only for software, measured in pipeline.",
    agencyTitle: "Typical agency",
    agencyNote: "Looks busy. Says nothing.",
    agencyRows: agencyReport,
    ourTitle: "The Vibrancy report",
    ourRows: vibrancyReport,
    ourNote: "What your board actually asks for.",
    caption: "Illustrative numbers.",
  },
  glance: {
    label: "At a glance",
    title: "A real team,",
    highlight: "with a real track record.",
    side: "The short version: who we are, where we work, and who certifies us.",
    partnersLabel: "Certified partners",
  },
  rules: {
    label: "How we work",
    title: "Four rules we",
    highlight: "don’t bend.",
    side: "They shape who we hire, what we report and what we say no to.",
    practice: "In practice",
    items: fixed([
      {
        title: "Pipeline, not vanity",
        text: "We report demos, trials and revenue. Clicks are a means.",
        image: "/images/about/pipeline.webp",
      },
      {
        title: "Senior people do the work",
        text: "The person in the pitch runs your account.",
        image: "/images/about/senior.webp",
      },
      {
        title: "Show the method",
        text: "Every score comes with the maths, so you can check it.",
        image: "/images/about/method.webp",
      },
      {
        title: "Build, don’t just advise",
        text: "Our designers and developers ship what we recommend.",
        image: "/images/about/build.webp",
      },
    ]),
  },
  team: { label: "The team" },
  careers: {
    label: "Careers",
    title: "Love software and marketing?",
    text: "We’re always glad to meet senior marketers, writers, designers and developers.",
    button: "See open roles",
  },
  cta: { ...homeCopy.cta, label: "Let’s talk growth" },
  seo: { title: "About", description },
};
