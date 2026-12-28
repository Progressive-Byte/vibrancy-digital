import type { CollectionConfig } from "payload";
import { groups, isAdmin, signedIn } from "../util";

const sent = { readOnly: true };

export const Leads: CollectionConfig = {
  slug: "leads",
  labels: { singular: "Message", plural: "Messages" },
  defaultSort: "-createdAt",
  access: {
    read: signedIn,
    // The contact form saves through the server, never through the public API.
    create: () => false,
    update: signedIn,
    delete: isAdmin,
  },
  admin: {
    group: groups.inbox,
    hideAPIURL: true,
    useAsTitle: "name",
    defaultColumns: ["name", "status", "service", "email", "createdAt"],
    listSearchableFields: ["name", "email", "message", "website"],
    description: "Everything people send through the contact form.",
  },
  fields: [
    {
      name: "status",
      type: "select",
      label: "Status",
      required: true,
      defaultValue: "new",
      index: true,
      admin: {
        position: "sidebar",
        components: { Cell: "@/cms/admin/status-cell#StatusCell" },
      },
      options: [
        { value: "new", label: "New" },
        { value: "contacted", label: "Contacted" },
        { value: "won", label: "Became a client" },
        { value: "closed", label: "Closed" },
      ],
    },
    {
      name: "reply",
      type: "ui",
      admin: {
        position: "sidebar",
        components: { Field: "@/cms/admin/reply-button#ReplyButton" },
      },
    },
    {
      name: "notes",
      type: "textarea",
      label: "Your notes",
      admin: {
        position: "sidebar",
        description: "Only your team sees this.",
      },
    },
    {
      type: "row",
      fields: [
        {
          name: "name",
          type: "text",
          label: "Name",
          required: true,
          admin: sent,
        },
        {
          name: "email",
          type: "text",
          label: "Email",
          required: true,
          admin: sent,
        },
      ],
    },
    {
      name: "service",
      type: "text",
      label: "Needs help with",
      admin: sent,
    },
    { name: "message", type: "textarea", label: "Message", admin: sent },
    {
      type: "row",
      fields: [
        { name: "website", type: "text", label: "Website", admin: sent },
        { name: "budget", type: "text", label: "Monthly budget", admin: sent },
      ],
    },
  ],
};
