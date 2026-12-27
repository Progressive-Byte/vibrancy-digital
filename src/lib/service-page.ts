import type { Metadata } from "next";
import { siteConfig } from "./site";

type ServicePage = {
  /** e.g. "/services/seo" */
  path: string;
  name: string;
  serviceType: string;
  /** Browser and search title. */
  title: string;
  description: string;
};

export function serviceMetadata({
  path,
  title,
  description,
}: Pick<ServicePage, "path" | "title" | "description">): Metadata {
  const social = {
    title: `${title} | ${siteConfig.name}`,
    description,
    images: "/opengraph-image",
  };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      siteName: siteConfig.name,
      url: path,
      ...social,
    },
    twitter: { card: "summary_large_image", ...social },
  };
}

/** Structured data for the page, ready to print inside a script tag. */
export function serviceJsonLd({
  path,
  name,
  serviceType,
  description,
}: Omit<ServicePage, "title">) {
  const url = `${siteConfig.url}${path}`;
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name,
        serviceType,
        description,
        url,
        provider: { "@id": `${siteConfig.url}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${siteConfig.url}/`,
          },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
    ],
  }).replace(/</g, "\\u003c");
}
