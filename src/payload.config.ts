import path from "node:path";
import { fileURLToPath } from "node:url";
import { mongooseAdapter } from "@payloadcms/db-mongodb";
import { resendAdapter } from "@payloadcms/email-resend";
import { cloudStoragePlugin } from "@payloadcms/plugin-cloud-storage";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { buildConfig } from "payload";
import sharp from "sharp";
import { Leads } from "./cms/collections/leads";
import {
  Logos,
  Media,
  Team,
  Testimonials,
  Users,
} from "./cms/collections/people";
import { CaseStudies, Posts } from "./cms/collections/publishing";
import { Services } from "./cms/collections/services";
import { About, Contact, Home, Settings } from "./cms/globals";
import { pageTexts } from "./cms/page-text";
import { loadBuiltInContent } from "./cms/seed";
import { mongoStorage } from "./cms/storage";

const src = path.dirname(fileURLToPath(import.meta.url));
const { RESEND_API_KEY, CONTACT_FROM_EMAIL = "" } = process.env;
const from = CONTACT_FROM_EMAIL.match(/^(.*?)\s*<(.+)>$/);

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET ?? "",
  db: mongooseAdapter({ url: process.env.MONGODB_URI ?? "" }),
  collections: [
    Leads,
    Posts,
    CaseStudies,
    Services,
    Team,
    Testimonials,
    Logos,
    Media,
    Users,
  ],
  globals: [Settings, Home, About, Contact, ...pageTexts],
  endpoints: [
    {
      path: "/load-content",
      method: "post",
      handler: async (req) => {
        if (req.user?.role !== "admin") {
          return Response.json({ ok: false }, { status: 403 });
        }
        await loadBuiltInContent(req);
        return Response.json({ ok: true });
      },
    },
  ],
  editor: lexicalEditor(),
  sharp,
  graphQL: { disable: true },
  upload: { limits: { fileSize: 4 * 1024 * 1024 } },
  plugins: [
    cloudStoragePlugin({ collections: { media: { adapter: mongoStorage } } }),
  ],
  // Sends "forgot password" emails with the contact form's Resend account.
  ...(RESEND_API_KEY &&
    CONTACT_FROM_EMAIL && {
      email: resendAdapter({
        apiKey: RESEND_API_KEY,
        defaultFromName: from?.[1] || "Vibrancy Digital",
        defaultFromAddress: from?.[2] ?? CONTACT_FROM_EMAIL,
      }),
    }),
  admin: {
    user: "users",
    importMap: { baseDir: path.resolve(src, "..") },
    meta: { titleSuffix: " · Vibrancy Digital" },
    components: {
      graphics: {
        Logo: "@/cms/admin/brand#Logo",
        Icon: "@/cms/admin/brand#Icon",
      },
      beforeNavLinks: ["@/cms/admin/nav-home#NavHome"],
      views: { dashboard: { Component: "@/cms/admin/dashboard#Dashboard" } },
    },
  },
  typescript: { outputFile: path.resolve(src, "payload-types.ts") },
});
