import path from "node:path";
import type { PayloadRequest } from "payload";
import { builtIn } from "@/lib/cms";
import { slugify } from "./util";

/**
 * Copies the content that is built into the code into the database, once.
 * Started from the button on the dashboard.
 */
export async function loadBuiltInContent(req: PayloadRequest) {
  const cms = req.payload;
  const settings = await cms.findGlobal({ slug: "settings" });
  if (settings.seeded) return;

  const rows = (items: readonly string[]) => items.map((text) => ({ text }));
  const uploaded = new Map<string, string>();

  /** Uploads an image from /public, or finds the one an earlier run uploaded. */
  async function image(src: string, alt: string) {
    const known = uploaded.get(src);
    if (known) return known;
    const { id } = await cms.create({
      collection: "media",
      data: { alt },
      filePath: path.join(process.cwd(), "public", src),
    });
    uploaded.set(src, id);
    return id;
  }

  // A run that stopped half way leaves entries behind: start clean. This never
  // touches a finished site, which is marked as seeded above.
  for (const collection of [
    "posts",
    "case-studies",
    "services",
    "team",
    "testimonials",
    "logos",
    "media",
  ] as const) {
    await cms.delete({ collection, where: { id: { exists: true } } });
  }

  const authors = new Map<string, string>();
  for (const member of builtIn.team) {
    const { id } = await cms.create({
      collection: "team",
      data: {
        name: member.name,
        role: member.role,
        photo: await image(member.photo, member.name),
      },
    });
    authors.set(member.name, id);
  }

  for (const item of builtIn.testimonials) {
    await cms.create({
      collection: "testimonials",
      data: { ...item, photo: await image(item.photo, item.name) },
    });
  }

  for (const logo of builtIn.logos) {
    await cms.create({
      collection: "logos",
      data: {
        name: logo.name,
        width: logo.width,
        image: await image(logo.src, `${logo.name} logo`),
      },
    });
  }

  for (const [position, service] of builtIn.services.entries()) {
    await cms.create({
      collection: "services",
      data: {
        position,
        name: service.name,
        theme: service.theme,
        outcome: service.outcome,
        description: service.description,
        stat: service.stat,
        included: rows(service.included),
        proof: service.proof,
        hero: { ...service.hero, checks: rows(service.hero.checks) },
        seo: service.seo,
        prices: service.prices.map(
          ({ title, text, price, unit, chips, badge }) => ({
            title,
            text,
            price,
            unit,
            badge,
            chips: rows(chips),
          }),
        ),
        faqs: service.faqs,
      },
    });
  }

  for (const [index, post] of builtIn.posts.entries()) {
    await cms.create({
      collection: "posts",
      data: {
        title: post.title,
        slug: slugify(post.title),
        category: post.category,
        readTime: post.readTime,
        author: authors.get(post.author),
        cover: await image(post.cover, ""),
        // Newest first, so the order on the home page stays the same.
        publishedAt: new Date(Date.now() - index * 60_000).toISOString(),
        _status: "published",
      },
    });
  }

  for (const item of builtIn.work) {
    await cms.create({
      collection: "case-studies",
      data: {
        name: item.name,
        slug: slugify(item.name),
        meta: item.meta,
        result: item.result,
        tags: rows(item.tags),
        cover: await image(item.cover, `${item.name} project`),
        _status: "published",
      },
    });
  }

  await cms.updateGlobal({
    slug: "home",
    data: {
      stats: builtIn.stats,
      results: builtIn.results.map((item) => ({
        ...item,
        tags: rows(item.tags),
      })),
      positioning: builtIn.positioning,
      faqs: builtIn.homeFaqs,
    },
  });
  await cms.updateGlobal({
    slug: "about",
    data: { facts: builtIn.aboutFacts },
  });
  await cms.updateGlobal({
    slug: "contact",
    data: { faqs: builtIn.contactFaqs },
  });
  await cms.updateGlobal({
    slug: "settings",
    data: { ...builtIn.contact, seeded: true },
  });
}
