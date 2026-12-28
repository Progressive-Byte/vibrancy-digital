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
import { getCopy } from "@/lib/cms";
import { entryMetadata } from "@/lib/entry-metadata";
import { siteConfig } from "@/lib/site";

export async function generateMetadata() {
  const { seo } = await getCopy("about");
  return entryMetadata({ path: "/about", ...seo });
}

export default async function AboutPage() {
  const copy = await getCopy("about");
  const { secondary, ...hero } = copy.hero;
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `About ${siteConfig.name}`,
    description: copy.seo.description,
    url: `${siteConfig.url}/about`,
    mainEntity: { "@id": `${siteConfig.url}/#organization` },
  }).replace(/</g, "\\u003c");
  return (
    <main className="sp">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <ServiceHero
        {...hero}
        ctaHref="/contact"
        secondary={{ label: secondary, href: "#team" }}
      >
        <AboutHeroVisual />
      </ServiceHero>
      <AboutStory />
      <AboutFacts />
      <AboutRules />
      <Team label={copy.team.label} hiringHref="#careers" />
      <LogoStrip />
      <Careers />
      <FinalCta {...copy.cta} />
    </main>
  );
}
