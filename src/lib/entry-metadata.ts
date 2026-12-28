import type { Metadata } from "next";
import { siteConfig } from "./site";

/** Search and sharing details for an article, a case study or their lists. */
export function entryMetadata({
  path,
  title,
  description,
  image = "/opengraph-image",
  article = false,
}: {
  path: string;
  title: string;
  description?: string;
  image?: string;
  article?: boolean;
}): Metadata {
  const social = {
    title: `${title} | ${siteConfig.name}`,
    description,
    images: image,
  };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: article ? "article" : "website",
      locale: siteConfig.locale,
      siteName: siteConfig.name,
      url: path,
      ...social,
    },
    twitter: { card: "summary_large_image", ...social },
  };
}
