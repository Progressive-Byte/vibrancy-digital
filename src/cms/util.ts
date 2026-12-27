import { revalidateTag } from "next/cache";
import type { Access, CollectionConfig, FieldHook } from "payload";
import { CMS_TAG } from "./tag";

/** Sidebar groups, in the order the dashboard shows them. */
export const groups = {
  inbox: "Inbox",
  publish: "Articles & work",
  pages: "Pages",
  content: "Website content",
  settings: "Settings",
};

export const signedIn: Access = ({ req }) => Boolean(req.user);
export const isAdmin: Access = ({ req }) => req.user?.role === "admin";
export const anyone: Access = () => true;

/** Visitors only get published entries; the team also sees drafts. */
export const publishedOnly: Access = ({ req }) =>
  req.user ? true : { _status: { equals: "published" } };

/** Rebuilds the public pages with the new content on their next visit. */
export function refreshSite() {
  try {
    revalidateTag(CMS_TAG, { expire: 0 });
  } catch {
    // Outside a request there is no cache to clear.
  }
}

export const refreshHooks = {
  afterChange: [() => refreshSite()],
  afterDelete: [() => refreshSite()],
} satisfies CollectionConfig["hooks"];

export function slugify(text: string) {
  return text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

/** Fills the web address from another field when it is left empty. */
export const slugFrom =
  (field: string): FieldHook =>
  ({ value, data }) => {
    const source = typeof value === "string" && value ? value : data?.[field];
    return typeof source === "string" ? slugify(source) : value;
  };
