import type { CollectionConfig } from "payload";
import { list, photo, slug } from "../fields";
import { groups, publishedOnly, refreshHooks, signedIn } from "../util";

const access = {
  read: publishedOnly,
  create: signedIn,
  update: signedIn,
  delete: signedIn,
};

export const Posts: CollectionConfig = {
  slug: "posts",
  labels: { singular: "Article", plural: "Articles" },
  defaultSort: "-publishedAt",
  access,
  hooks: refreshHooks,
  versions: { drafts: true, maxPerDoc: 20 },
  admin: {
    group: groups.publish,
    hideAPIURL: true,
    useAsTitle: "title",
    defaultColumns: ["title", "category", "_status", "publishedAt"],
    description:
      "The three newest show on the home page. A card opens its own page once the article has text.",
    preview: (doc) => (doc?.slug ? `/insights/${doc.slug}` : null),
  },
  fields: [
    { name: "title", type: "text", label: "Title", required: true },
    {
      name: "excerpt",
      type: "textarea",
      label: "Short summary",
      maxLength: 200,
      admin: {
        description: "One or two sentences. Google and social media show this.",
      },
    },
    photo("cover", "Cover image"),
    { name: "content", type: "richText", label: "Article" },
    slug("title", "/insights"),
    {
      name: "category",
      type: "text",
      label: "Topic",
      required: true,
      admin: { position: "sidebar", placeholder: "AI SEARCH" },
    },
    {
      name: "author",
      type: "relationship",
      relationTo: "team",
      label: "Written by",
      admin: { position: "sidebar" },
    },
    {
      name: "publishedAt",
      type: "date",
      label: "Date",
      defaultValue: () => new Date().toISOString(),
      admin: { position: "sidebar" },
    },
    {
      name: "readTime",
      type: "text",
      label: "Reading time",
      admin: {
        position: "sidebar",
        placeholder: "8 min read",
        description: "Leave empty to count it from the text.",
      },
    },
  ],
};

export const CaseStudies: CollectionConfig = {
  slug: "case-studies",
  labels: { singular: "Case study", plural: "Case studies" },
  orderable: true,
  access,
  hooks: refreshHooks,
  versions: { drafts: true, maxPerDoc: 20 },
  admin: {
    group: groups.publish,
    hideAPIURL: true,
    useAsTitle: "name",
    defaultColumns: ["name", "result", "_status"],
    description:
      "The first four show on the home page. Drag to change the order.",
    preview: (doc) => (doc?.slug ? `/work/${doc.slug}` : null),
  },
  fields: [
    {
      type: "row",
      fields: [
        {
          name: "name",
          type: "text",
          label: "Client or project",
          required: true,
        },
        {
          name: "result",
          type: "text",
          label: "Main result",
          required: true,
          admin: { placeholder: "+184% demo requests" },
        },
      ],
    },
    {
      name: "meta",
      type: "text",
      label: "Industry and work",
      required: true,
      admin: { placeholder: "FINTECH · WEBSITE & PAID ADS" },
    },
    {
      name: "excerpt",
      type: "textarea",
      label: "Short summary",
      maxLength: 200,
    },
    photo("cover", "Cover image"),
    { name: "content", type: "richText", label: "The story" },
    slug("name", "/work"),
    list("tags", "Tags", { maxRows: 4, admin: { position: "sidebar" } }),
  ],
};
