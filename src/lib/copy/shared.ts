import { footerCompany, navLinks } from "../content";
import { free } from "./define";

/** The menu at the top and the footer. */
export const menuCopy = {
  menu: {
    links: free(navLinks),
    contact: "Contact",
    book: "Book a call",
  },
  footer: {
    text: "Growth marketing for SaaS, apps and software companies that want to be impossible to ignore.",
    servicesTitle: "SERVICES",
    companyTitle: "COMPANY",
    links: free(footerCompany),
    touchTitle: "GET IN TOUCH",
    call: "Book a strategy call",
    copyright: "© 2026 Vibrancy Digital. All rights reserved.",
    legal: free([
      { label: "Privacy policy", href: "#top" },
      { label: "Terms", href: "#top" },
      { label: "Cookies", href: "#top" },
    ]),
  },
};

/** Wording that is the same on every page. */
export const sharedCopy = {
  logos: {
    label:
      "TRUSTED BY AMBITIOUS TEAMS ACROSS TECH, RETAIL, TRAVEL & PUBLIC SECTOR",
  },
  faq: {
    title: "Questions,",
    highlight: "answered.",
    button: "Book a 20-min call",
  },
  cta: {
    fieldLabel: "Your product or website URL",
    placeholder: "yourproduct.com",
    error: "Please enter your website address first.",
    fine: "Free · Delivered in 48 hours · No obligation",
  },
  faces: {
    items: [
      { photo: "/images/people/about-03.webp" },
      { photo: "/images/people/amy.png" },
      { photo: "/images/people/about-02.webp" },
    ],
  },
  proof: {
    label: "Proof",
    allButton: "View all case studies",
    readButton: "Read the case study",
    reviewer: "Arif Rahman · Founder & CEO",
    reviewerPhoto: "/images/team/arif.webp",
  },
  prices: { from: "From" },
  fit: {
    yesTitle: "A good fit if…",
    noTitle: "Not a fit if…",
    line: "Sounds like you?",
    link: "Book a 20-min call",
  },
  other: { title: "Or explore another service", link: "All services" },
};

/** The lists of articles and case studies, what follows each one, and the 404. */
export const listsCopy = {
  insights: {
    label: "Insights",
    title: "Growth playbooks,",
    highlight: "straight from the work.",
    description:
      "Practical growth playbooks for SaaS and apps — AI search, paid ads, content and app marketing.",
    empty: "Our first articles are on their way. Have a question now?",
    emptyLink: "Ask us directly",
    back: "All insights",
  },
  work: {
    label: "Case studies",
    title: "Successful projects,",
    highlight: "real business outcomes.",
    description:
      "How we grew SaaS products, apps and software companies — what we did and what it changed.",
    empty:
      "We’re writing up our case studies. Want to hear about a project now?",
    emptyLink: "Ask us directly",
    back: "All case studies",
  },
  end: {
    title: "Want results like this for your product?",
    button: "Get a free growth audit",
  },
  notFound: {
    title: "This page",
    highlight: "isn’t here.",
    text: "It may have moved, or the link has a typo.",
    button: "Go to the home page",
  },
};
