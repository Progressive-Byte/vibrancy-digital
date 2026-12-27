import Link from "next/link";
import { Faq } from "@/components/landing/faq";
import { FinalCta } from "@/components/landing/final-cta";
import { ArrowRight } from "@/components/landing/icons";
import { LogoStrip } from "@/components/landing/intro-sections";
import { OtherServices } from "@/components/service/other-services";
import { PolicyBar, PriceCards, ToolList } from "@/components/service/pricing";
import { SectionHead } from "@/components/service/section-head";
import { SeoHeroVisual } from "@/components/service/seo/hero-visual";
import {
  SeoDecide,
  SeoIncluded,
  SeoProblems,
  SeoProof,
  SeoReport,
  SeoTimeline,
} from "@/components/service/seo/sections";
import { ServiceHero } from "@/components/service/service-hero";
import { seoFaqs, seoPrices, seoTools } from "@/lib/seo-page";
import { serviceJsonLd, serviceMetadata } from "@/lib/service-page";

const page = {
  path: "/services/seo",
  name: "SEO",
  serviceType: "Search engine optimization",
  title: "SaaS SEO & AI search",
  description:
    "SEO for SaaS, measured in trials and demos — not traffic. Our own developers build the fixes, so recommendations actually ship.",
};

export const metadata = serviceMetadata(page);

export default function SeoPage() {
  return (
    <main className="sp">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serviceJsonLd(page) }}
      />
      <ServiceHero
        name="SEO"
        eyebrow="SaaS SEO · Google + AI search"
        title="Found on Google."
        highlight="Named by AI."
        lead="SEO for SaaS, measured in trials and demos — not traffic. And because our developers build the fixes, recommendations actually ship."
        cta="Get a free SEO audit"
        secondary={{ label: "See how we prioritise", href: "#prioritise" }}
        checks={[
          "Fixes built by our own developers",
          "The audit is yours to keep",
        ]}
        caption="Example. Your audit shows your real numbers."
      >
        <SeoHeroVisual />
      </ServiceHero>
      <LogoStrip />
      <SeoProblems />
      <SeoDecide />
      <SeoIncluded />
      <SeoReport />
      <SeoTimeline />
      <SeoProof />

      <section className="sp-section is-close">
        <div className="vd-container">
          <SectionHead
            label="Pricing"
            title="Clear pricing."
            highlight="No paid links."
          >
            <p className="sp-side" style={{ maxWidth: 470 }}>
              One monthly retainer. Three months minimum, because SEO takes time
              to show up in pipeline.
            </p>
          </SectionHead>
          <PriceCards prices={seoPrices} />
          <PolicyBar label="Our link policy">
            <p>No paid links and no link networks — only mentions we earn.</p>
            <Link href="/contact?service=SEO">
              Get a sample audit (PDF) <ArrowRight width={16} height={16} />
            </Link>
          </PolicyBar>
          <ToolList tools={seoTools} />
        </div>
      </section>

      <Faq
        label="FAQ"
        items={seoFaqs}
        helpText="Talk to our SEO lead for 20 minutes. No pitch deck, just an honest look at your search."
      />
      <FinalCta
        label="Your next step"
        title="See where search"
        highlight="is leaking demos."
        body="Get a free SEO audit — technical health, keyword gaps and AI visibility, with a sample roadmap. It’s yours to keep."
        button="Get my free SEO audit"
        note="Prepared by our SEO lead — not a bot."
        service="SEO"
      >
        <OtherServices current="seo" />
      </FinalCta>
    </main>
  );
}
