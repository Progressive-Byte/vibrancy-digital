import type { CollectionConfig } from "payload";
import { faqs, list } from "../fields";
import { anyone, groups, refreshHooks, signedIn } from "../util";

export const Services: CollectionConfig = {
  slug: "services",
  labels: { singular: "Service", plural: "Services & prices" },
  defaultSort: "position",
  access: {
    read: anyone,
    // Each service has its own designed page, so the seven are fixed.
    create: () => false,
    update: signedIn,
    delete: () => false,
  },
  hooks: refreshHooks,
  admin: {
    group: groups.content,
    hideAPIURL: true,
    useAsTitle: "name",
    defaultColumns: ["name", "outcome", "updatedAt"],
    description:
      "Name, headline, prices and questions of the seven services. The other sections of each page are under Pages.",
  },
  fields: [
    {
      name: "name",
      type: "text",
      label: "Service name",
      required: true,
      maxLength: 60,
      admin: {
        description:
          "Also used in the footer, the contact form and links to this page.",
      },
    },
    {
      name: "theme",
      type: "text",
      required: true,
      unique: true,
      admin: { hidden: true },
    },
    {
      name: "position",
      type: "number",
      required: true,
      admin: { hidden: true },
    },
    {
      type: "tabs",
      tabs: [
        {
          label: "Prices",
          fields: [
            list("prices", "Price cards", {
              minRows: 1,
              maxRows: 4,
              fields: [
                {
                  type: "row",
                  fields: [
                    {
                      name: "title",
                      type: "text",
                      label: "Package",
                      required: true,
                    },
                    {
                      name: "price",
                      type: "text",
                      label: "Price",
                      required: true,
                      admin: { placeholder: "$1,500" },
                    },
                    {
                      name: "unit",
                      type: "text",
                      label: "Per",
                      required: true,
                      admin: { placeholder: "/ month" },
                    },
                  ],
                },
                {
                  name: "text",
                  type: "textarea",
                  label: "What they get",
                  required: true,
                },
                list("chips", "Small labels", { maxRows: 3 }),
                {
                  name: "badge",
                  type: "text",
                  label: "Badge",
                  admin: { placeholder: "Most teams start here" },
                },
              ],
            }),
          ],
        },
        {
          label: "Top of the page",
          name: "hero",
          fields: [
            {
              name: "eyebrow",
              type: "text",
              label: "Small line above",
              required: true,
            },
            {
              type: "row",
              fields: [
                {
                  name: "title",
                  type: "text",
                  label: "Headline",
                  required: true,
                },
                {
                  name: "highlight",
                  type: "text",
                  label: "Headline, blue part",
                  required: true,
                },
              ],
            },
            {
              name: "lead",
              type: "textarea",
              label: "Introduction",
              required: true,
            },
            { name: "cta", type: "text", label: "Button text", required: true },
            list("checks", "Points under the button", { maxRows: 3 }),
            { name: "caption", type: "text", label: "Note under the picture" },
          ],
        },
        { label: "Questions", fields: [faqs()] },
        {
          label: "Home page card",
          fields: [
            { name: "outcome", type: "text", label: "Promise", required: true },
            {
              name: "description",
              type: "textarea",
              label: "Description",
              required: true,
            },
            {
              name: "stat",
              type: "text",
              label: "Result label",
              required: true,
            },
            list("included", "What’s included", { maxRows: 6 }),
            {
              name: "proof",
              type: "group",
              label: "Proof",
              fields: [
                {
                  type: "row",
                  fields: [
                    {
                      name: "value",
                      type: "text",
                      label: "Number",
                      required: true,
                    },
                    {
                      name: "label",
                      type: "text",
                      label: "Of what",
                      required: true,
                    },
                    {
                      name: "note",
                      type: "text",
                      label: "Where from",
                      required: true,
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: "Google",
          name: "seo",
          description: "How the page looks in search results.",
          fields: [
            {
              name: "title",
              type: "text",
              label: "Title",
              required: true,
              maxLength: 70,
            },
            {
              name: "description",
              type: "textarea",
              label: "Description",
              required: true,
              maxLength: 200,
            },
          ],
        },
      ],
    },
  ],
};
