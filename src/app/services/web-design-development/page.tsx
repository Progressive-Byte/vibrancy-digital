import { Faq } from "@/components/landing/faq";
import { FinalCta } from "@/components/landing/final-cta";
import { LogoStrip } from "@/components/landing/intro-sections";
import { Fit } from "@/components/service/fit";
import { OtherServices } from "@/components/service/other-services";
import { PolicyBar, PriceCards, ToolList } from "@/components/service/pricing";
import { SectionHead } from "@/components/service/section-head";
import { ServiceHero } from "@/components/service/service-hero";
import { WebHeroVisual } from "@/components/service/web/hero-visual";
import {
  WebBuild,
  WebCompare,
  WebMigration,
  WebProcess,
  WebProof,
  WebSites,
} from "@/components/service/web/sections";
import { serviceJsonLd, serviceMetadata } from "@/lib/service-page";
import { webFaqs, webFit, webPrices, webTools } from "@/lib/web-page";

const page = {
  path: "/services/web-design-development",
  name: "Web Design & Development",
  serviceType: "Web design and development for SaaS and apps",
  title: "Web design & development for SaaS and apps",
  description:
    "Designed and built in-house for SaaS and apps — wired to your CRM, safe to migrate, easy for marketing to edit, and improved every month.",
};

export const metadata = serviceMetadata(page);

export default function WebDesignPage() {
  return (
    <main className="sp">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serviceJsonLd(page) }}
      />
      <ServiceHero
        name={page.name}
        eyebrow="Web Design & Development · SaaS & apps"
        title="A website that"
        highlight="fills your pipeline."
        lead={page.description}
        cta="Get a free website teardown"
        secondary={{ label: "See before / after", href: "#before-after" }}
        checks={[
          "Design and build under one roof",
          "Rankings protected at launch",
        ]}
      >
        <WebHeroVisual />
      </ServiceHero>
      <LogoStrip />
      <WebBuild />
      <WebCompare />
      <WebProcess />
      <WebMigration />
      <WebSites />
      <WebProof />

      <section className="sp-section is-close">
        <div className="vd-container">
          <SectionHead
            label="Is it a fit?"
            title="Is now the time"
            highlight="for a new site?"
          >
            <p className="sp-side" style={{ maxWidth: 440 }}>
              A rebuild is a big moment. Here’s when we’re the right team for
              it.
            </p>
          </SectionHead>
          <Fit {...webFit} />
        </div>
      </section>

      <section className="sp-section is-close">
        <div className="vd-container">
          <SectionHead
            label="Pricing"
            title="Build it once."
            highlight="We look after it."
          >
            <p className="sp-side" style={{ maxWidth: 470 }}>
              A fixed price to build. Then an optional care plan, so the site
              stays fast and safe.
            </p>
          </SectionHead>
          <PriceCards prices={webPrices} />
          <PolicyBar label="Speed promise">
            <p>
              Every site we launch targets a 90+ mobile PageSpeed score.
            </p>
          </PolicyBar>
          <ToolList label="Built on" tools={webTools} />
        </div>
      </section>

      <Faq
        label="FAQ"
        items={webFaqs}
        helpText="Talk to our web lead for 20 minutes. No pitch deck, just an honest look at your site."
      />
      <FinalCta
        label="Your next step"
        title="See what your site"
        highlight="is costing you."
        body="Get a free website teardown — speed, conversion and SEO, with the five fixes we’d make first. It’s yours to keep."
        button="Get my free website teardown"
        note="Prepared by our web lead — not a bot."
        service={page.name}
      >
        <OtherServices current="web" />
      </FinalCta>
    </main>
  );
}
