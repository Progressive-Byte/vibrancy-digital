import { Faq } from "@/components/landing/faq";
import { FinalCta } from "@/components/landing/final-cta";
import { LogoStrip } from "@/components/landing/intro-sections";
import { ContentHeroVisual } from "@/components/service/content/hero-visual";
import {
  ContentCompare,
  ContentDistribution,
  ContentProcess,
  ContentProof,
  ContentTypes,
  ContentWork,
} from "@/components/service/content/sections";
import { OtherServices } from "@/components/service/other-services";
import { PolicyBar, PriceCards } from "@/components/service/pricing";
import { SectionHead } from "@/components/service/section-head";
import { ServiceHero } from "@/components/service/service-hero";
import { contentFaqs, contentPrices } from "@/lib/content-page";
import { serviceJsonLd, serviceMetadata } from "@/lib/service-page";

const page = {
  path: "/services/content-marketing",
  name: "Content Marketing",
  serviceType: "Content marketing for B2B SaaS",
  title: "Expert-led content marketing for B2B SaaS",
  description:
    "We interview the people who know your product, then write the comparison pages, use cases and guides your buyers read before they sign up.",
};

export const metadata = serviceMetadata(page);

export default function ContentMarketingPage() {
  return (
    <main className="sp">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serviceJsonLd(page) }}
      />
      <ServiceHero
        name={page.name}
        eyebrow="Content Marketing · B2B SaaS"
        title="Expert-led content."
        highlight="Measured in sign-ups."
        lead={page.description}
        cta="Get a free content audit"
        secondary={{ label: "See a real brief", href: "#the-work" }}
        checks={[
          "Every piece starts with an interview",
          "A person writes every sentence",
        ]}
        caption="Illustrative example — fictional product."
      >
        <ContentHeroVisual />
      </ServiceHero>
      <LogoStrip />
      <ContentCompare />
      <ContentTypes />
      <ContentWork />
      <ContentProcess />
      <ContentDistribution />
      <ContentProof />

      <section className="sp-section is-close">
        <div className="vd-container">
          <SectionHead
            label="Pricing"
            title="Priced per piece,"
            highlight="or per month."
          >
            <p className="sp-side" style={{ maxWidth: 470 }}>
              Try one piece first. Most teams move to a monthly program once
              they see the first results.
            </p>
          </SectionHead>
          <PriceCards prices={contentPrices} />
          <PolicyBar label="Not sure yet?">
            <p>Start with the free content audit. Your quote comes with it.</p>
          </PolicyBar>
        </div>
      </section>

      <Faq
        label="FAQ"
        items={contentFaqs}
        helpText="Talk to our content lead for 20 minutes. No pitch deck, just an honest look at your blog."
      />
      <FinalCta
        label="Your next step"
        title="Find the 10 pages"
        highlight="closest to a sign-up."
        body="Get a free content audit — we review your site and show the 10 pages and topics most likely to turn readers into trials."
        button="Get my free content audit"
        note="Prepared by our content lead — not a bot."
        service={page.name}
      >
        <OtherServices current="content" />
      </FinalCta>
    </main>
  );
}
