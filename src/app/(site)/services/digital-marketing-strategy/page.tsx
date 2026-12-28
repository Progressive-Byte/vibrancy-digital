import Link from "next/link";
import { Faq } from "@/components/landing/faq";
import { FinalCta } from "@/components/landing/final-cta";
import { ArrowRight } from "@/components/landing/icons";
import { LogoStrip } from "@/components/landing/intro-sections";
import { Fit } from "@/components/service/fit";
import { OtherServices } from "@/components/service/other-services";
import { PolicyBar, PriceCards } from "@/components/service/pricing";
import { SectionHead } from "@/components/service/section-head";
import { ServiceHero } from "@/components/service/service-hero";
import { StrategyHeroVisual } from "@/components/service/strategy/hero-visual";
import {
  StrategyMoves,
  StrategyOptions,
  StrategyPlan,
  StrategyProblems,
  StrategyProof,
  StrategySteps,
} from "@/components/service/strategy/sections";
import { getCopy, getService } from "@/lib/cms";
import { serviceJsonLd, serviceMetadata } from "@/lib/service-page";

const page = {
  path: "/services/digital-marketing-strategy",
  serviceType: "Digital marketing strategy",
};

export async function generateMetadata() {
  const { seo } = await getService("strategy");
  return serviceMetadata({ path: page.path, ...seo });
}

export default async function StrategyPage() {
  const [service, copy] = await Promise.all([
    getService("strategy"),
    getCopy("strategy"),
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
        secondary={{ label: copy.top.secondary, href: "#sample-plan" }}
      >
        <StrategyHeroVisual />
      </ServiceHero>
      <LogoStrip />
      <StrategyProblems />
      <StrategyPlan />
      <StrategyMoves />
      <StrategySteps />
      <StrategyOptions />
      <StrategyProof />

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
            {copy.pricing.policyLink && (
              <Link href={`/contact?service=${encodeURIComponent(service.name)}`}>
                {copy.pricing.policyLink} <ArrowRight width={16} height={16} />
              </Link>
            )}
          </PolicyBar>
        </div>
      </section>

      <Faq {...copy.faq} items={service.faqs} />
      <FinalCta {...copy.cta} service={service.name}>
        <OtherServices current="strategy" />
      </FinalCta>
    </main>
  );
}
