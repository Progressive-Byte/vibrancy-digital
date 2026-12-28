import type { ArrayField, Field, UploadField } from "payload";
import { slugFrom } from "./util";

export const photo = (
  name: string,
  label: string,
  required = true,
): UploadField => ({
  name,
  type: "upload",
  relationTo: "media",
  label,
  required,
});

export const slug = (from: string, path: string): Field => ({
  name: "slug",
  type: "text",
  label: "Web address",
  unique: true,
  index: true,
  admin: {
    position: "sidebar",
    description: `Shown as ${path}/your-address. Leave empty to create it from the title.`,
  },
  hooks: { beforeValidate: [slugFrom(from)] },
  validate: (value: unknown) =>
    value
      ? true
      : "Use at least one English letter or number in the web address.",
});

export const list = (
  name: string,
  label: string,
  extra: Partial<ArrayField> = {},
): ArrayField => ({
  name,
  type: "array",
  label,
  fields: [{ name: "text", type: "text", label: "Text", required: true }],
  admin: {
    initCollapsed: true,
    components: { RowLabel: "@/cms/admin/row-label#RowLabel" },
  },
  ...extra,
});

export const faqs = (): ArrayField =>
  list("faqs", "Questions & answers", {
    fields: [
      {
        name: "question",
        type: "text",
        label: "Question",
        required: true,
      },
      {
        name: "answer",
        type: "textarea",
        label: "Answer",
        required: true,
      },
    ],
  });
