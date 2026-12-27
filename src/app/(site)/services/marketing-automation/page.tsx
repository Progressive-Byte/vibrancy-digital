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
import { getCopy, getService } from "@/lib/cms";
import { serviceJsonLd, serviceMetadata } from "@/lib/service-page";

const page = {
  path: "/services/marketing-automation",
  serviceType: "Marketing automation for SaaS and apps",
};

export async function generateMetadata() {
  const { seo } = await getService("automation");
  return serviceMetadata({ path: page.path, ...seo });
}

export default async function MarketingAutomationPage() {
  const [service, copy] = await Promise.all([
    getService("automation"),
    getCopy("automation"),
  ]);
  return (
    <main className="sp">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serviceJsonLd({
            ...page,
            name: service.name,
            description: service.seo.description,
          }),
        }}
      />
      <ServiceHero
        name={service.name}
        {...service.hero}
        secondary={{ label: copy.top.secondary, href: "#lifecycle-map" }}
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
          <SectionHead {...copy.pricing} sideWidth={470} />
          <AutomationModels prices={service.prices} />
          <PolicyBar label={copy.pricing.policyLabel}>
            <p>{copy.pricing.policy}</p>
          </PolicyBar>
          <ToolList
            label={copy.pricing.toolsLabel}
            tools={copy.pricing.tools}
          />
        </div>
      </section>

      <AutomationProof />
      <Faq {...copy.faq} items={service.faqs} />
      <FinalCta {...copy.cta} service={service.name}>
        <OtherServices current="automation" />
      </FinalCta>
    </main>
  );
}
