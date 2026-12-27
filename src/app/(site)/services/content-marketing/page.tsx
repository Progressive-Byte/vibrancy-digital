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

import { getCopy, getService } from "@/lib/cms";
import { serviceJsonLd, serviceMetadata } from "@/lib/service-page";

const page = {
  path: "/services/content-marketing",
  serviceType: "Content marketing for B2B SaaS",
};

export async function generateMetadata() {
  const { seo } = await getService("content");
  return serviceMetadata({ path: page.path, ...seo });
}

export default async function ContentMarketingPage() {
  const [service, copy] = await Promise.all([
    getService("content"),
    getCopy("content"),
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
        secondary={{ label: copy.top.secondary, href: "#the-work" }}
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
          <SectionHead {...copy.pricing} sideWidth={470} />
          <PriceCards prices={service.prices} />
          <PolicyBar label={copy.pricing.policyLabel}>
            <p>{copy.pricing.policy}</p>
          </PolicyBar>
        </div>
      </section>

      <Faq {...copy.faq} items={service.faqs} />
      <FinalCta {...copy.cta} service={service.name}>
        <OtherServices current="content" />
      </FinalCta>
    </main>
  );
}
