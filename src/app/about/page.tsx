import type { Metadata } from "next";
import { AboutHeroVisual } from "@/components/about/hero-visual";
import {
  AboutFacts,
  AboutRules,
  AboutStory,
  Careers,
} from "@/components/about/sections";
import { FinalCta } from "@/components/landing/final-cta";
import { LogoStrip } from "@/components/landing/intro-sections";
import { Team } from "@/components/landing/team";
import { ServiceHero } from "@/components/service/service-hero";
import { siteConfig } from "@/lib/site";

const description =
  "Vibrancy Digital is a growth marketing agency for SaaS, app and software companies. Strategy, content, SEO, web, automation and AI — run by one senior team and reported in pipeline.";

const social = {
  title: `About | ${siteConfig.name}`,
  description,
  images: "/opengraph-image",
};

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    url: "/about",
    ...social,
  },
  twitter: { card: "summary_large_image", ...social },
};

const jsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: `About ${siteConfig.name}`,
  description,
  url: `${siteConfig.url}/about`,
  mainEntity: { "@id": `${siteConfig.url}/#organization` },
}).replace(/</g, "\\u003c");

export default function AboutPage() {
  return (
    <main className="sp">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <ServiceHero
        eyebrow={`About ${siteConfig.name}`}
        title="Only software."
        highlight="Only senior people."
        lead={description}
        cta="Book a call"
        ctaHref="/contact"
        secondary={{ label: "Meet the team", href: "#team" }}
        checks={[
          "Based in Dhaka, working worldwide",
          "Every account led by a senior",
        ]}
      >
        <AboutHeroVisual />
      </ServiceHero>
      <AboutStory />
      <AboutFacts />
      <AboutRules />
      <Team label="The team" hiringHref="#careers" />
      <LogoStrip />
      <Careers />
      <FinalCta label="Let’s talk growth" />
    </main>
  );
}
