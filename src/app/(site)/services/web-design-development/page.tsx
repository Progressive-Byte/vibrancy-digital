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
import { getCopy, getService } from "@/lib/cms";
import { serviceJsonLd, serviceMetadata } from "@/lib/service-page";

const page = {
  path: "/services/web-design-development",
  serviceType: "Web design and development for SaaS and apps",
};

export async function generateMetadata() {
  const { seo } = await getService("web");
  return serviceMetadata({ path: page.path, ...seo });
}

export default async function WebDesignPage() {
  const [service, copy] = await Promise.all([
    getService("web"),
    getCopy("web"),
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
        secondary={{ label: copy.top.secondary, href: "#before-after" }}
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
          <SectionHead {...copy.fit} sideWidth={440} />
          <Fit yes={copy.fit.yes} no={copy.fit.no} />
        </div>
      </section>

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
        <OtherServices current="web" />
      </FinalCta>
    </main>
  );
}
