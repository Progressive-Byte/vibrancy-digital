import type { CollectionConfig } from "payload";
import { photo } from "../fields";
import { anyone, groups, isAdmin, refreshHooks, signedIn } from "../util";

const website = {
  read: anyone,
  create: signedIn,
  update: signedIn,
  delete: signedIn,
};

const drag = "Drag the rows to change the order on the website.";

export const Team: CollectionConfig = {
  slug: "team",
  labels: {
    singular: "Team member",
    plural: "Team",
  },
  orderable: true,
  access: website,
  hooks: refreshHooks,
  admin: {
    group: groups.content,
    hideAPIURL: true,
    useAsTitle: "name",
    defaultColumns: ["name", "role", "photo"],
    description: drag,
  },
  fields: [
    {
      type: "row",
      fields: [
        { name: "name", type: "text", label: "Name", required: true },
        { name: "role", type: "text", label: "Job title", required: true },
      ],
    },
    photo("photo", "Photo"),
    {
      name: "linkedin",
      type: "text",
      label: "LinkedIn link",
      admin: { placeholder: "https://www.linkedin.com/in/…" },
      validate: webLink,
    },
  ],
};

export const Testimonials: CollectionConfig = {
  slug: "testimonials",
  labels: {
    singular: "Client review",
    plural: "Client reviews",
  },
  orderable: true,
  access: website,
  hooks: refreshHooks,
  admin: {
    group: groups.content,
    hideAPIURL: true,
    useAsTitle: "name",
    defaultColumns: ["name", "role", "photo"],
    description: drag,
  },
  fields: [
    {
      name: "quote",
      type: "textarea",
      label: "What they said",
      required: true,
      maxLength: 400,
      admin: {
        description: "Without quote marks; the website adds them.",
      },
    },
    {
      type: "row",
      fields: [
        { name: "name", type: "text", label: "Name", required: true },
        {
          name: "role",
          type: "text",
          label: "Job title and company",
          required: true,
        },
      ],
    },
    photo("photo", "Photo"),
  ],
};

export const Logos: CollectionConfig = {
  slug: "logos",
  labels: {
    singular: "Client logo",
    plural: "Client logos",
  },
  orderable: true,
  access: website,
  hooks: refreshHooks,
  admin: {
    group: groups.content,
    hideAPIURL: true,
    useAsTitle: "name",
    defaultColumns: ["name", "image"],
    description:
      "The “Trusted by” strip on every page. Drag to change the order.",
  },
  fields: [
    { name: "name", type: "text", label: "Company name", required: true },
    photo("image", "Logo"),
    {
      name: "width",
      type: "number",
      label: "Width on the website (px)",
      defaultValue: 100,
      min: 40,
      max: 180,
      required: true,
    },
  ],
};

export const Users: CollectionConfig = {
  slug: "users",
  labels: { singular: "User", plural: "Users" },
  auth: {
    tokenExpiration: 60 * 60 * 24 * 7,
    maxLoginAttempts: 5,
    lockTime: 10 * 60 * 1000,
  },
  access: {
    read: ({ req }) =>
      req.user?.role === "admin"
        ? true
        : req.user
          ? { id: { equals: req.user.id } }
          : false,
    create: isAdmin,
    update: ({ req }) =>
      req.user?.role === "admin"
        ? true
        : req.user
          ? { id: { equals: req.user.id } }
          : false,
    delete: isAdmin,
    unlock: isAdmin,
  },
  hooks: {
    beforeChange: [
      // Whoever sets up the dashboard is its admin.
      async ({ operation, data, req }) => {
        if (operation !== "create") return data;
        // Not count(): MongoDB refuses that inside a transaction.
        const { docs } = await req.payload.find({
          collection: "users",
          limit: 1,
          pagination: false,
          req,
        });
        return docs.length === 0 ? { ...data, role: "admin" } : data;
      },
    ],
  },
  admin: {
    group: groups.settings,
    hideAPIURL: true,
    useAsTitle: "name",
    defaultColumns: ["name", "email", "role"],
    description: "People who can sign in to this dashboard.",
  },
  fields: [
    { name: "name", type: "text", label: "Name", required: true },
    {
      name: "role",
      type: "select",
      label: "Role",
      required: true,
      defaultValue: "editor",
      saveToJWT: true,
      // Not on the "create your first user" form: that person is the admin.
      admin: { condition: (_data, _siblings, { user }) => Boolean(user) },
      access: {
        create: ({ req }) => req.user?.role === "admin",
        update: ({ req }) => req.user?.role === "admin",
      },
      options: [
        { value: "admin", label: "Admin — everything, including users" },
        { value: "editor", label: "Editor — messages and content" },
      ],
    },
  ],
};

export const Media: CollectionConfig = {
  slug: "media",
  labels: { singular: "Image", plural: "Images" },
  access: website,
  hooks: refreshHooks,
  admin: {
    group: groups.content,
    hideAPIURL: true,
    defaultColumns: ["filename", "alt", "updatedAt"],
    description: "JPG, PNG, WebP or SVG, up to 4 MB.",
  },
  upload: {
    mimeTypes: [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/avif",
      "image/svg+xml",
    ],
    resizeOptions: { width: 2400, withoutEnlargement: true },
    focalPoint: false,
    crop: false,
  },
  fields: [
    {
      name: "alt",
      type: "text",
      label: "What the image shows",
      admin: {
        description: "Read out to blind visitors and used by Google.",
      },
    },
  ],
};

/** Only http(s) links, so a pasted "javascript:" link can never run. */
export function webLink(value: unknown) {
  if (!value) return true;
  return typeof value === "string" && /^https?:\/\/\S+$/i.test(value)
    ? true
    : "Paste the full link, starting with https://";
}
