import { contactSteps } from "../content";
import { fixed } from "./define";
import { homeCopy } from "./home";

export const contactCopy = {
  hero: {
    label: "Contact us",
    title: "Let’s talk about",
    highlight: "your growth.",
    lead: "Tell us where you are and what you need. A senior strategist reads every message — no bots, no sales scripts.",
  },
  ways: {
    callTitle: "Book a 20-minute call",
    callText: "Pick a time that suits you",
    emailTitle: "Email us",
    officeTitle: "Office",
    officeNote: "GMT+6, working worldwide",
  },
  form: {
    title: "Send us a message",
    name: "Your name",
    namePlaceholder: "Sam Taylor",
    email: "Work email",
    emailPlaceholder: "sam@yourproduct.com",
    service: "What do you need help with?",
    servicePlaceholder: "Choose a service",
    message: "Anything else?",
    messageHint: "(optional)",
    messagePlaceholder: "Tell us about your product and goals…",
    more: "Add your website and budget",
    moreHint: "optional, helps us prepare",
    website: "Website",
    websitePlaceholder: "yourproduct.com",
    budget: "Monthly budget",
    budgetPlaceholder: "Any currency",
    button: "Send message",
    sending: "Sending…",
    note: "Takes about a minute. We reply within one working day and never share your details.",
    sentTitle: "Message sent",
    sentText:
      "Thanks for reaching out. A senior strategist will reply within one working day.",
    again: "Send another message",
    failed: "Your message was not sent. Please try again, or email us at",
  },
  next: {
    label: "What happens next",
    title: "Three steps,",
    highlight: "no pressure.",
    steps: fixed(contactSteps),
  },
  faq: { ...homeCopy.faq, label: "FAQ", helpTitle: "Prefer to talk?" },
  seo: {
    title: "Contact",
    description:
      "Tell us where you are and what you need. A senior strategist at Vibrancy Digital reads every message and replies within one working day.",
  },
};
