import type { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";
import { cacheLife, cacheTag } from "next/cache";
import { cache } from "react";
import { CMS_TAG } from "@/cms/tag";
import type { CaseStudy, Media, Post } from "@/payload-types";
import { aboutFacts } from "./about-page";
import {
  clientLogos,
  contactFaqs,
  faqs,
  insights,
  positioning,
  resultCases,
  stats,
  teamMembers,
  testimonials,
  workProjects,
} from "./content";
import { copies, type Copies, type CopyName, copySlug } from "./copy";
import { mergeCopy } from "./copy/define";
import { type Question, type SiteService, servicePages } from "./service-pages";
import { services, type ServiceTheme } from "./services";
import { siteConfig } from "./site";

export type PostCard = {
  title: string;
  category: string;
  author: string;
  photo: string;
  readTime: string;
  cover: string;
  /** Its own page, once the article has text. */
  href?: string;
  excerpt?: string;
  date?: string;
  updated?: string;
};

export type WorkCard = {
  name: string;
  meta: string;
  tags: string[];
  result: string;
  cover: string;
  href?: string;
  excerpt?: string;
  updated?: string;
};

export type Site = {
  contact: {
    email: string;
    phone: string;
    address: string;
    bookingUrl: string;
  };
  socials: { linkedin: string; x: string; instagram: string; behance: string };
  logos: { name: string; src: string; width: number; height: number }[];
  team: { name: string; role: string; photo: string; linkedin?: string }[];
  testimonials: { quote: string; name: string; role: string; photo: string }[];
  services: SiteService[];
  positioning: { lead: string; rest: string; highlight: string; tail: string };
  stats: { value: number; suffix: string; caption: string }[];
  results: {
    prefix: string;
    value: number;
    suffix: string;
    metric: string;
    title: string;
    industry: string;
    tags: string[];
  }[];
  homeFaqs: Question[];
  contactFaqs: Question[];
  aboutFacts: { value: string; label: string }[];
  posts: PostCard[];
  work: WorkCard[];
};

/** The content in the code: shown until the database is set up and loaded. */
export const builtIn: Site = {
  contact: {
    email: siteConfig.email,
    phone: "+880 1XXX-XXXXXX",
    address: "Dhaka, Bangladesh",
    bookingUrl: siteConfig.bookingUrl,
  },
  socials: { linkedin: "", x: "", instagram: "", behance: "" },
  logos: clientLogos,
  team: [...teamMembers],
  testimonials: [...testimonials],
  services: services.map((service) => ({
    ...service,
    ...servicePages[service.theme],
  })),
  positioning,
  stats,
  results: resultCases.map((item) => ({
    prefix: item.metricPrefix,
    value: item.metricValue,
    suffix: item.metricSuffix,
    metric: item.metricLabel,
    title: item.title,
    industry: item.industry,
    tags: [...item.tags],
  })),
  homeFaqs: faqs,
  contactFaqs,
  aboutFacts,
  posts: [...insights],
  work: workProjects.map(({ visual, ...project }) => ({
    ...project,
    cover: `/images/work/${visual}.webp`,
  })),
};

export const cmsConfigured = () =>
  Boolean(process.env.MONGODB_URI && process.env.PAYLOAD_SECRET);

export async function getCms() {
  const [{ getPayload }, { default: config }] = await Promise.all([
    import("payload"),
    import("@payload-config"),
  ]);
  return getPayload({ config });
}

/**
 * Everything the public pages show, read once and kept until someone saves a
 * change in the dashboard. A database error is not swallowed: the visitor
 * then keeps the last good page instead of getting old built-in content.
 */
export const getSite = cache(async (): Promise<Site> => {
  "use cache";
  cacheTag(CMS_TAG);
  if (!cmsConfigured()) {
    cacheLife("max");
    return builtIn;
  }

  const cms = await getCms();
  const settings = await cms.findGlobal({ slug: "settings" });
  if (!settings.seeded) {
    cacheLife("minutes");
    return builtIn;
  }

  cacheLife("hours");
  const all = { pagination: false, depth: 1 } as const;
  const published = {
    ...all,
    overrideAccess: false,
    where: { _status: { equals: "published" } },
  } as const;
  const [home, about, contact, team, quotes, logos, pages, posts, work] =
    await Promise.all([
      cms.findGlobal({ slug: "home" }),
      cms.findGlobal({ slug: "about" }),
      cms.findGlobal({ slug: "contact" }),
      cms.find({ collection: "team", sort: "_order", ...all }),
      cms.find({ collection: "testimonials", sort: "_order", ...all }),
      cms.find({ collection: "logos", sort: "_order", ...all }),
      cms.find({ collection: "services", sort: "position", ...all }),
      cms.find({ collection: "posts", sort: "-publishedAt", ...published }),
      cms.find({ collection: "case-studies", sort: "_order", ...published }),
    ]);

  return {
    contact: {
      email: settings.email,
      phone: settings.phone,
      address: settings.address,
      bookingUrl: settings.bookingUrl ?? "",
    },
    socials: {
      linkedin: settings.socials?.linkedin ?? "",
      x: settings.socials?.x ?? "",
      instagram: settings.socials?.instagram ?? "",
      behance: settings.socials?.behance ?? "",
    },
    logos: logos.docs.map((logo) => {
      const image = media(logo.image);
      const ratio =
        image?.width && image.height ? image.height / image.width : 0.4;
      return {
        name: logo.name,
        src: image?.url ?? "",
        width: logo.width,
        height: Math.round(logo.width * ratio),
      };
    }),
    team: team.docs.map((member) => ({
      name: member.name,
      role: member.role,
      photo: media(member.photo)?.url ?? "",
      linkedin: member.linkedin ?? undefined,
    })),
    testimonials: quotes.docs.map((item) => ({
      quote: item.quote,
      name: item.name,
      role: item.role,
      photo: media(item.photo)?.url ?? "",
    })),
    services: builtIn.services.map((base) => {
      const page = pages.docs.find((doc) => doc.theme === base.theme);
      if (!page) return base;
      return {
        ...base,
        name: page.name,
        outcome: page.outcome,
        description: page.description,
        stat: page.stat,
        included: texts(page.included),
        proof: page.proof,
        hero: {
          ...page.hero,
          checks: texts(page.hero.checks),
          caption: page.hero.caption ?? undefined,
        },
        seo: page.seo,
        prices: (page.prices ?? []).map((price) => ({
          title: price.title,
          text: price.text,
          price: price.price,
          unit: price.unit,
          chips: texts(price.chips),
          badge: price.badge ?? undefined,
        })),
        faqs: questions(page.faqs),
      };
    }),
    positioning: home.positioning,
    stats: (home.stats ?? []).map((stat) => ({
      value: stat.value,
      suffix: stat.suffix ?? "",
      caption: stat.caption,
    })),
    results: (home.results ?? []).map((item) => ({
      prefix: item.prefix ?? "",
      value: item.value,
      suffix: item.suffix ?? "",
      metric: item.metric,
      title: item.title,
      industry: item.industry,
      tags: texts(item.tags),
    })),
    homeFaqs: questions(home.faqs),
    contactFaqs: questions(contact.faqs),
    aboutFacts: (about.facts ?? []).map(({ value, label }) => ({
      value,
      label,
    })),
    posts: posts.docs.map(postCard),
    work: work.docs.map(workCard),
  };
});

/** The wording of one page: what the dashboard has, over what the code has. */
async function readCopy(name: CopyName) {
  "use cache";
  cacheTag(CMS_TAG);
  if (!cmsConfigured()) {
    cacheLife("max");
    return copies[name];
  }
  cacheLife("hours");
  const cms = await getCms();
  const saved = await cms.findGlobal({ slug: copySlug(name), depth: 1 });
  return mergeCopy(copies[name], saved);
}

export const getCopy = cache(readCopy) as <Name extends CopyName>(
  name: Name,
) => Promise<Copies[Name]>;

export async function getService(theme: ServiceTheme): Promise<SiteService> {
  const { services: all } = await getSite();
  return all.find((service) => service.theme === theme) as SiteService;
}

export type Entry<Card> = Card & { content: SerializedEditorState };

/** A published article with text, or null. */
export async function getPost(slug: string): Promise<Entry<PostCard> | null> {
  "use cache";
  cacheTag(CMS_TAG);
  cacheLife("hours");
  const doc = await findEntry("posts", slug);
  return doc && hasText(doc.content)
    ? {
        ...postCard(doc as Post),
        content: doc.content as SerializedEditorState,
      }
    : null;
}

/** A published case study with text, or null. */
export async function getCaseStudy(
  slug: string,
): Promise<Entry<WorkCard> | null> {
  "use cache";
  cacheTag(CMS_TAG);
  cacheLife("hours");
  const doc = await findEntry("case-studies", slug);
  return doc && hasText(doc.content)
    ? {
        ...workCard(doc as CaseStudy),
        content: doc.content as SerializedEditorState,
      }
    : null;
}

async function findEntry(collection: "posts" | "case-studies", slug: string) {
  if (!cmsConfigured()) return null;
  const cms = await getCms();
  const { docs } = await cms.find({
    collection,
    limit: 1,
    depth: 2,
    overrideAccess: false,
    where: {
      slug: { equals: slug },
      _status: { equals: "published" },
    },
  });
  return docs[0] ?? null;
}

function postCard(post: Post): PostCard {
  const author = typeof post.author === "object" ? post.author : null;
  const words = plainText(post.content?.root).split(/\s+/).filter(Boolean);
  return {
    title: post.title,
    category: post.category,
    author: author?.name ?? siteConfig.name,
    photo: media(author?.photo)?.url ?? "",
    readTime:
      post.readTime ||
      `${Math.max(1, Math.round(words.length / 220))} min read`,
    cover: media(post.cover)?.url ?? "",
    href: words.length > 0 ? `/insights/${post.slug}` : undefined,
    excerpt: post.excerpt ?? undefined,
    date: post.publishedAt ?? undefined,
    updated: post.updatedAt,
  };
}

function workCard(item: CaseStudy): WorkCard {
  return {
    name: item.name,
    meta: item.meta,
    tags: texts(item.tags),
    result: item.result,
    cover: media(item.cover)?.url ?? "",
    href: hasText(item.content) ? `/work/${item.slug}` : undefined,
    excerpt: item.excerpt ?? undefined,
    updated: item.updatedAt,
  };
}

function media(value: string | Media | null | undefined): Media | null {
  return typeof value === "object" ? (value ?? null) : null;
}

function texts(rows: { text: string }[] | null | undefined) {
  return (rows ?? []).map((row) => row.text);
}

function questions(rows: Question[] | null | undefined): Question[] {
  return (rows ?? []).map(({ question, answer }) => ({ question, answer }));
}

type Node = { text?: unknown; children?: unknown };

function plainText(node: unknown): string {
  const { text, children } = (node ?? {}) as Node;
  if (typeof text === "string") return text;
  return Array.isArray(children) ? children.map(plainText).join(" ") : "";
}

function hasText(content: Post["content"]) {
  return plainText(content?.root).trim() !== "";
}
