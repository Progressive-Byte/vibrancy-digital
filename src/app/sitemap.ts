import type { MetadataRoute } from "next";
import { cacheLife, cacheTag } from "next/cache";
import { CMS_TAG } from "@/cms/tag";
import { getSite } from "@/lib/cms";
import { services } from "@/lib/services";
import { siteConfig } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheTag(CMS_TAG);
  cacheLife("hours");
  const { posts, work } = await getSite();
  const entries = (
    path: string,
    cards: { href?: string; updated?: string }[],
  ) => {
    const live = cards.filter((card) => card.href);
    if (live.length === 0) return [];
    return [{ href: path }, ...live].map(
      ({ href, updated }: (typeof cards)[number]) => ({
        url: `${siteConfig.url}${href}`,
        lastModified: updated ? new Date(updated) : new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.7,
      }),
    );
  };
  return [
    {
      url: `${siteConfig.url}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...services
      .filter((service) => service.href)
      .map((service) => ({
        url: `${siteConfig.url}${service.href}`,
        lastModified: new Date(),
        changeFrequency: "monthly" as const,
        priority: 0.9,
      })),
    {
      url: `${siteConfig.url}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteConfig.url}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...entries("/work", work),
    ...entries("/insights", posts),
  ];
}
