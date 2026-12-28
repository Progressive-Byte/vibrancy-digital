import type { ArrayField, Field } from "payload";
import {
  isDesign,
  isFixed,
  isFree,
  isPicture,
  rowShape,
} from "@/lib/copy/define";
import { list } from "./fields";

type Values = Record<string, unknown>;

/** What a field is called in the dashboard. Others use their own key. */
const labels: Record<string, string> = {
  label: "Small line above the heading",
  title: "Heading",
  highlight: "Heading, blue part",
  side: "Text next to the heading",
  lead: "Introduction",
  leadShort: "Introduction on phones",
  tag: "Small line above the heading",
  tagShort: "Small line on phones",
  eyebrow: "Small line above the heading",
  body: "Text",
  cta: "Button",
  secondary: "Second button",
  when: "When",
  who: "Who says it",
  fix: "How we fix it",
  fixLabel: "Label above the fix",
  pains: "Problem cards",
  kind: "Kind of client",
  value: "Number",
  valueLabel: "What the number means",
  growth: "Growth in the chart (×)",
  role: "Line above the reviewer",
  note: "Note",
  noteLabel: "Note, bold start",
  image: "Picture",
  imageAlt: "Describe the picture (for screen readers)",
  photo: "Photo",
  href: "Link",
  items: "Cards",
  rows: "Rows",
  seo: "Google",
  faqs: "Questions & answers",
  helpTitle: "Help card, title",
  helpText: "Help card, text",
  policyLabel: "Bar under the prices, bold start",
  policy: "Bar under the prices, text",
  policyLink: "Bar under the prices, link",
  toolsLabel: "Line above the tools",
  fine: "Small print",
  yes: "“Yes” list",
  no: "“No” list",
  kpi: "KPI",
  tech: "Logos at the bottom",
  techLabel: "Line above those logos",
  verified: "Badge on each partner",
  weights: "Parts of the score",
  ticket: "Example ticket",
  end: "Last card",
};

/** Inside a list these read better than the section wording above. */
const rowLabels: Record<string, string> = {
  label: "Label",
  title: "Title",
  value: "Value",
  role: "Role",
};

export const humanise = (key: string) =>
  key.charAt(0).toUpperCase() +
  key.slice(1).replace(/[A-Z]/g, (letter) => ` ${letter.toLowerCase()}`);

/** Headings, names and anything one clicks on cannot be empty. */
const needed =
  /^(title|name|cta|secondary|contact|book|call|hiring|again|sending|back)$|(button|link)$/i;

/** Form fields for a set of texts, already filled with the current wording. */
export function copyFields(values: Values, inRow = false): Field[] {
  const fields: Field[] = [];
  const entries = Object.entries(values).filter(
    ([key, value]) => !isDesign(key, value),
  );
  for (let i = 0; i < entries.length; i++) {
    const [key, value] = entries[i];
    // The two halves of a heading belong next to each other.
    if (key === "title" && entries[i + 1]?.[0] === "highlight") {
      const other = entries[++i];
      fields.push({
        type: "row",
        fields: [copyField(key, value, inRow), copyField(...other, inRow)],
      });
    } else {
      fields.push(copyField(key, value, inRow));
    }
  }
  return fields;
}

function copyField(key: string, value: unknown, inRow: boolean): Field {
  const label = (inRow && rowLabels[key]) || labels[key] || humanise(key);

  if (isPicture(value)) {
    return {
      name: key,
      type: "upload",
      relationTo: "media",
      label,
      admin: { description: "Leave empty to keep the original picture." },
    };
  }
  if (typeof value === "string") {
    // In a list every row starts out empty: the rows bring their own wording.
    const defaultValue = inRow ? undefined : value;
    const common = { name: key, label, defaultValue };
    if (key === "href") {
      return { ...common, type: "text", required: true, validate: siteLink };
    }
    const required = needed.test(key) && key !== "policyLink";
    return value.length > 60 || key === "side" || key === "body"
      ? { ...common, type: "textarea", required }
      : { ...common, type: "text", required };
  }
  if (typeof value === "number") {
    return {
      name: key,
      type: "number",
      label,
      required: true,
      min: 0,
      defaultValue: inRow ? undefined : value,
    };
  }
  if (Array.isArray(value)) return copyList(key, label, value, inRow);
  return {
    name: key,
    type: "group",
    label,
    fields: copyFields(value as Values, inRow),
  };
}

function copyList(
  key: string,
  label: string,
  value: unknown[],
  inRow: boolean,
): ArrayField {
  if (typeof value[0] === "string") {
    return list(key, label, {
      ...(!inRow && { defaultValue: value.map((text) => ({ text })) }),
    });
  }
  const rows = value as Values[];
  const locked = isFixed(value);
  const base = list(key, label);
  return {
    ...base,
    minRows: locked ? rows.length : 1,
    // More rows than the design was made for would not fit.
    maxRows: isFree(value) ? 12 : rows.length,
    defaultValue: rows.map(startRow),
    admin: {
      ...base.admin,
      isSortable: !locked,
      ...(locked && {
        description: `This part of the design always shows ${rows.length}.`,
      }),
    },
    fields: [
      ...copyFields(rowShape(rows), true),
      // Remembers which row of the design this one was, also after sorting.
      { name: "original", type: "number", admin: { hidden: true } },
    ],
  };
}

/** A built-in row in the shape the form saves it. */
function startRow(row: Values, original: number): Values {
  const result: Values = { original };
  for (const [key, value] of Object.entries(row)) {
    if (isDesign(key, value) || isPicture(value)) continue;
    result[key] =
      Array.isArray(value) && typeof value[0] === "string"
        ? value.map((text) => ({ text }))
        : value;
  }
  return result;
}

const siteLink = (value: unknown) =>
  typeof value === "string" && /^(\/|#|https?:\/\/|mailto:|tel:)/.test(value)
    ? true
    : "Start with / for a page of this site, or with https:// for another one.";
