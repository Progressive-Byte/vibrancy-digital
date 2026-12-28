import { Faq } from "@/components/landing/faq";
import { FinalCta } from "@/components/landing/final-cta";
import { LogoStrip } from "@/components/landing/intro-sections";
import { OtherServices } from "@/components/service/other-services";
import { PolicyBar, PriceCards, ToolList } from "@/components/service/pricing";
import { SaasHeroVisual } from "@/components/service/saas/hero-visual";
import {
  SaasFunnel,
  SaasProblems,
  SaasProof,
  SaasServices,
  SaasStart,
  SaasStoreListing,
} from "@/components/service/saas/sections";
import { SectionHead } from "@/components/service/section-head";
import { ServiceHero } from "@/components/service/service-hero";
import { getCopy, getService } from "@/lib/cms";
import { serviceJsonLd, serviceMetadata } from "@/lib/service-page";

const page = {
  path: "/services/saas-app-marketing",
  serviceType: "SaaS and mobile app marketing",
};

export async function generateMetadata() {
  const { seo } = await getService("saas");
  return serviceMetadata({ path: page.path, ...seo });
}

export default async function SaasPage() {
  const [service, copy] = await Promise.all([
    getService("saas"),
    getCopy("saas"),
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
        secondary={{ label: copy.top.secondary, href: "#how-we-start" }}
      >
        <SaasHeroVisual />
      </ServiceHero>
      <LogoStrip />
      <SaasProblems />
      <SaasFunnel />
      <SaasServices />
      <SaasStoreListing />
      <SaasProof />
      <SaasStart />

      <section className="sp-section is-close">
        <div className="vd-container">
          <SectionHead {...copy.pricing} sideWidth={470} />
          <PriceCards prices={service.prices} />
          <PolicyBar label={copy.pricing.policyLabel}>
            <p>{copy.pricing.policy}</p>
          </PolicyBar>
          <ToolList
            label={copy.pricing.toolsLabel}
            tools={copy.pricing.tools}
          />
        </div>
      </section>

      <Faq {...copy.faq} items={service.faqs} />
      <FinalCta {...copy.cta} service={service.name}>
        <OtherServices current="saas" />
      </FinalCta>
    </main>
  );
}
