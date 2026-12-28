import type { Field, GlobalConfig } from "payload";
import { copies, type CopyName, copySlug } from "@/lib/copy";
import { copyFields, humanise } from "./copy-fields";
import { groups, refreshSite, signedIn } from "./util";

type Section = Record<string, unknown>;

/** Names for sections that do not start with a small line of their own. */
const sectionNames: Record<string, string> = {
  top: "Top of the page",
  hero: "Top of the page",
  why: "Why us, and company numbers",
  resultsHead: "Results",
  difference: "Us or a typical agency",
  ai: "AI marketing",
  seo: "Google",
  ways: "Call, email and office",
  form: "Contact form",
  faq: "Questions",
  cta: "Free audit panel",
  proof: "Case study",
  menu: "Menu at the top",
  logos: "“Trusted by” strip",
  faces: "Small photos of your team",
  prices: "Price cards",
  fit: "“Is it a fit?” lists",
  other: "Links to the other services",
  end: "After an article",
  notFound: "“Page not found”",
  insights: "Articles page",
  work: "Case studies page",
};

function sectionName(page: CopyName, key: string, section: Section) {
  const label = typeof section.label === "string" ? section.label : "";
  // The home page numbers its sections: "(03) SELECTED WORK".
  if (page === "home" && /^\(\d+\)/.test(label)) {
    if (key in sectionNames && !["insights", "work"].includes(key)) {
      return sectionNames[key];
    }
    const text = label.replace(/^\(\d+\)\s*/, "").toLowerCase();
    return text.charAt(0).toUpperCase() + text.slice(1);
  }
  if (page !== "lists" && ["insights", "work"].includes(key)) return label;
  return sectionNames[key] ?? (label || humanise(key));
}

/**
 * One closed panel per section, in the order of the page. `extra` adds fields
 * that are stored next to the wording, such as the questions.
 */
export function pageSections(
  page: CopyName,
  extra: Record<string, Field[]> = {},
): Field[] {
  const sections = Object.entries(copies[page] as Record<string, Section>);
  return sections.map(([key, section]) => ({
    type: "collapsible",
    label: sectionName(page, key, section),
    admin: { initCollapsed: true },
    fields: [
      {
        name: key,
        type: "group",
        label: false,
        admin: { hideGutter: true },
        fields: copyFields(section),
      },
      ...(extra[key] ?? []),
    ],
  }));
}

const page = (
  name: CopyName,
  label: string,
  description: string,
): GlobalConfig => ({
  slug: copySlug(name),
  label,
  access: { read: signedIn, update: signedIn },
  hooks: { afterChange: [() => refreshSite()] },
  admin: { group: groups.pages, hideAPIURL: true, description },
  fields: pageSections(name),
});

const service = (name: CopyName, label: string) =>
  page(
    name,
    label,
    "The sections of this page, from top to bottom. The headline, prices and questions are under “Services & prices”.",
  );

export const pageTexts: GlobalConfig[] = [
  service("strategy", "Strategy page"),
  service("saas", "SaaS & app page"),
  service("content", "Content page"),
  service("seo", "SEO page"),
  service("web", "Web design page"),
  service("automation", "Automation page"),
  service("ai", "AI marketing page"),
  page("menu", "Menu & footer", "Shown on every page."),
  page(
    "shared",
    "Repeated texts",
    "Wording that is the same on several pages. Change it once here.",
  ),
  page(
    "lists",
    "Articles, case studies & 404",
    "The two list pages, what follows an article, and the “not found” page.",
  ),
];
