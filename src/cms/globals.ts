import type { GlobalConfig } from "payload";
import { webLink } from "./collections/people";
import { faqs, list } from "./fields";
import { pageSections } from "./page-text";
import { anyone, groups, refreshSite, signedIn } from "./util";

const shared = {
  access: { read: anyone, update: signedIn },
  hooks: { afterChange: [() => refreshSite()] },
} satisfies Partial<GlobalConfig>;

const inOrder = "The sections of this page, from top to bottom.";

const social = (name: string, label: string) => ({
  name,
  type: "text" as const,
  label,
  validate: webLink,
  admin: { placeholder: "https://…" },
});

export const Settings: GlobalConfig = {
  slug: "settings",
  label: "Contact & social links",
  ...shared,
  admin: {
    group: groups.settings,
    hideAPIURL: true,
    description: "Used in the footer and on the contact page.",
  },
  fields: [
    {
      type: "row",
      fields: [
        { name: "email", type: "email", label: "Email", required: true },
        { name: "phone", type: "text", label: "Phone", required: true },
      ],
    },
    { name: "address", type: "text", label: "Address", required: true },
    {
      name: "bookingUrl",
      type: "text",
      label: "Calendar link",
      validate: webLink,
      admin: {
        placeholder: "https://cal.com/…",
        description:
          "For “Book a 20-minute call”. Without it the button opens an email.",
      },
    },
    {
      name: "socials",
      type: "group",
      label: "Social media",
      fields: [
        {
          type: "row",
          fields: [social("linkedin", "LinkedIn"), social("x", "X")],
        },
        {
          type: "row",
          fields: [
            social("instagram", "Instagram"),
            social("behance", "Behance"),
          ],
        },
      ],
    },
    // Set once the built-in content is copied over. Until then the site shows that.
    { name: "seeded", type: "checkbox", admin: { hidden: true } },
  ],
};

export const Home: GlobalConfig = {
  slug: "home",
  label: "Home page",
  ...shared,
  admin: { group: groups.pages, hideAPIURL: true, description: inOrder },
  fields: pageSections("home", {
    why: [
      {
        name: "positioning",
        type: "group",
        label: "Statement",
        fields: [
          {
            name: "lead",
            type: "textarea",
            label: "Opening",
            required: true,
          },
          {
            name: "rest",
            type: "textarea",
            label: "Continues",
            required: true,
          },
          {
            name: "highlight",
            type: "text",
            label: "Blue word",
            required: true,
          },
          { name: "tail", type: "text", label: "Ending", required: true },
        ],
      },
      list("stats", "Company numbers", {
        minRows: 1,
        maxRows: 4,
        fields: [
          {
            type: "row",
            fields: [
              {
                name: "value",
                type: "number",
                label: "Number",
                required: true,
              },
              {
                name: "suffix",
                type: "text",
                label: "After it",
                admin: { placeholder: "+" },
              },
            ],
          },
          {
            name: "caption",
            type: "text",
            label: "Meaning",
            required: true,
          },
        ],
      }),
    ],
    resultsHead: [
      list("results", "Result cards", {
        minRows: 1,
        maxRows: 3,
        fields: [
          {
            type: "row",
            fields: [
              {
                name: "prefix",
                type: "text",
                label: "Before",
                admin: { placeholder: "+" },
              },
              {
                name: "value",
                type: "number",
                label: "Number",
                required: true,
              },
              {
                name: "suffix",
                type: "text",
                label: "After",
                admin: { placeholder: "%" },
              },
            ],
          },
          {
            name: "metric",
            type: "text",
            label: "Of what",
            required: true,
          },
          {
            name: "title",
            type: "text",
            label: "What happened",
            required: true,
          },
          {
            name: "industry",
            type: "text",
            label: "Kind of client",
            required: true,
          },
          list("tags", "Tags", { maxRows: 4 }),
        ],
      }),
    ],
    faq: [faqs()],
  }),
};

export const About: GlobalConfig = {
  slug: "about",
  label: "About page",
  ...shared,
  admin: { group: groups.pages, hideAPIURL: true, description: inOrder },
  fields: pageSections("about", {
    glance: [
      list("facts", "Company facts", {
        minRows: 1,
        maxRows: 4,
        fields: [
          {
            type: "row",
            fields: [
              { name: "value", type: "text", label: "Value", required: true },
              { name: "label", type: "text", label: "Meaning", required: true },
            ],
          },
        ],
      }),
    ],
  }),
};

export const Contact: GlobalConfig = {
  slug: "contact",
  label: "Contact page",
  ...shared,
  admin: { group: groups.pages, hideAPIURL: true, description: inOrder },
  fields: pageSections("contact", { faq: [faqs()] }),
};
