import Link from "next/link";
import { Faq } from "@/components/landing/faq";
import { FinalCta } from "@/components/landing/final-cta";
import { ArrowRight } from "@/components/landing/icons";
import { LogoStrip } from "@/components/landing/intro-sections";
import { AiHeroVisual } from "@/components/service/ai/hero-visual";
import {
  AiGeo,
  AiOffers,
  AiProblems,
  AiProof,
  AiScorecard,
  AiStart,
} from "@/components/service/ai/sections";
import { OtherServices } from "@/components/service/other-services";
import { PolicyBar, PriceCards, ToolList } from "@/components/service/pricing";
import { SectionHead } from "@/components/service/section-head";
import { ServiceHero } from "@/components/service/service-hero";
import { getCopy, getService } from "@/lib/cms";
import { serviceJsonLd, serviceMetadata } from "@/lib/service-page";

const page = {
  path: "/services/ai-marketing",
  serviceType: "Generative engine optimization and AI agents",
};

export async function generateMetadata() {
  const { seo } = await getService("ai");
  return serviceMetadata({ path: page.path, ...seo });
}

export default async function AiMarketingPage() {
  const [service, copy] = await Promise.all([getService("ai"), getCopy("ai")]);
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
        secondary={{ label: copy.top.secondary, href: "#scorecard" }}
      >
        <AiHeroVisual />
      </ServiceHero>
      <LogoStrip />
      <AiProblems />
      <AiGeo />
      <AiOffers />
      <AiScorecard />
      <AiStart />
      <AiProof />

      <section className="sp-section is-close">
        <div className="vd-container">
          <SectionHead {...copy.pricing} sideWidth={470} />
          <PriceCards prices={service.prices} />
          <PolicyBar label={copy.pricing.policyLabel}>
            <p>{copy.pricing.policy}</p>
            {/* TODO: link the PDF itself once there is one. */}
            {copy.pricing.policyLink && (
              <Link href={`/contact?service=${encodeURIComponent(service.name)}`}>
                {copy.pricing.policyLink} <ArrowRight width={15} height={15} />
              </Link>
            )}
          </PolicyBar>
          <ToolList
            label={copy.pricing.toolsLabel}
            tools={copy.pricing.tools}
          />
        </div>
      </section>

      <Faq {...copy.faq} items={service.faqs} />
      <FinalCta {...copy.cta} service={service.name}>
        <OtherServices current="ai" />
      </FinalCta>
    </main>
  );
}
