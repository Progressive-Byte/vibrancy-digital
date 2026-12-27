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
import { getCopy, getService } from "@/lib/cms";
import { serviceJsonLd, serviceMetadata } from "@/lib/service-page";

const page = {
  path: "/services/seo",
  serviceType: "Search engine optimization",
};

export async function generateMetadata() {
  const { seo } = await getService("seo");
  return serviceMetadata({ path: page.path, ...seo });
}

export default async function SeoPage() {
  const [service, copy] = await Promise.all([
    getService("seo"),
    getCopy("seo"),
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
        secondary={{ label: copy.top.secondary, href: "#prioritise" }}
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
          <ToolList
            label={copy.pricing.toolsLabel}
            tools={copy.pricing.tools}
          />
        </div>
      </section>

      <Faq {...copy.faq} items={service.faqs} />
      <FinalCta {...copy.cta} service={service.name}>
        <OtherServices current="seo" />
      </FinalCta>
    </main>
  );
}
