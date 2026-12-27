import { Faq } from "@/components/landing/faq";
import { FinalCta } from "@/components/landing/final-cta";
import { LogoStrip } from "@/components/landing/intro-sections";
import { AutomationHeroVisual } from "@/components/service/automation/hero-visual";
import {
  AutomationMap,
  AutomationMigration,
  AutomationModels,
  AutomationProof,
  AutomationStart,
  AutomationSystem,
} from "@/components/service/automation/sections";
import { OtherServices } from "@/components/service/other-services";
import { PolicyBar, ToolList } from "@/components/service/pricing";
import { SectionHead } from "@/components/service/section-head";
import { ServiceHero } from "@/components/service/service-hero";
import { automationFaqs, automationTools } from "@/lib/automation-page";
import { serviceJsonLd, serviceMetadata } from "@/lib/service-page";

const page = {
  path: "/services/marketing-automation",
  name: "Marketing Automation",
  serviceType: "Marketing automation for SaaS and apps",
  title: "Marketing automation for SaaS and apps",
  description:
    "Onboarding, trials, lead scoring and sales handoff for SaaS and apps — built in your HubSpot or Customer.io and reported in pipeline, not open rates.",
};

export const metadata = serviceMetadata(page);

export default function MarketingAutomationPage() {
  return (
    <main className="sp">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serviceJsonLd(page) }}
      />
      <ServiceHero
        name={page.name}
        eyebrow="Marketing Automation · HubSpot + Customer.io"
        title="Automation that"
        highlight="shows up in revenue."
        lead={page.description}
        cta="Get a free lifecycle review"
        secondary={{ label: "See the lifecycle map", href: "#lifecycle-map" }}
        checks={["Works in your existing portal", "Sales-led and product-led"]}
      >
        <AutomationHeroVisual />
      </ServiceHero>
      <LogoStrip />
      <AutomationSystem />
      <AutomationMap />
      <AutomationStart />
      <AutomationMigration />

      <section className="sp-section is-close">
        <div className="vd-container">
          <SectionHead
            label="Ways to work"
            title="Start small,"
            highlight="or run it all."
          >
            <p className="sp-side" style={{ maxWidth: 470 }}>
              Start with an audit, build what matters, then let us run it.
              Switching platforms? Migrate first.
            </p>
          </SectionHead>
          <AutomationModels />
          <PolicyBar label="Your data">
            <p>
              You own your data and every workflow we build. Consent and GDPR
              settings are part of every setup.
            </p>
          </PolicyBar>
          <ToolList tools={automationTools} />
        </div>
      </section>

      <AutomationProof />
      <Faq
        label="FAQ"
        items={automationFaqs}
        helpText="Talk to our lifecycle lead for 20 minutes. No pitch deck, just an honest look at your setup."
      />
      <FinalCta
        label="Your next step"
        title="Find the revenue your"
        highlight="lifecycle is leaking."
        body="Get a free lifecycle review — your portal, data and live workflows, with the five fixes worth the most."
        button="Get my free lifecycle review"
        note="Prepared by our lifecycle lead — not a bot."
        service={page.name}
      >
        <OtherServices current="automation" />
      </FinalCta>
    </main>
  );
}
