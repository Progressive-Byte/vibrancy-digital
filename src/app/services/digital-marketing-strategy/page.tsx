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
import { serviceJsonLd, serviceMetadata } from "@/lib/service-page";
import { strategyFaqs, strategyFit, strategyPrices } from "@/lib/strategy-page";

const page = {
  path: "/services/digital-marketing-strategy",
  name: "Digital Marketing Strategy",
  serviceType: "Digital marketing strategy",
  title: "Digital marketing strategy for SaaS & apps",
  description:
    "A growth plan built on your real funnel data — covering Google, paid, content and AI search, and measured in pipeline, not clicks.",
};

export const metadata = serviceMetadata(page);

export default function StrategyPage() {
  return (
    <main className="sp">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serviceJsonLd(page) }}
      />
      <ServiceHero
        name={page.name}
        eyebrow="Digital Marketing Strategy · SaaS & apps"
        title="Know exactly where"
        highlight="your next dollar goes."
        lead={page.description}
        cta="Get your free growth audit"
        secondary={{ label: "See a sample plan", href: "#sample-plan" }}
        checks={[
          "Senior strategist on every audit",
          "90-day start, then month-to-month",
        ]}
        caption="Example split. Your plan sets yours — and re-ranks it every quarter."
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
          <SectionHead
            label="Is it a fit?"
            title="Built for teams"
            highlight="ready to grow."
          >
            <p className="sp-side" style={{ maxWidth: 440 }}>
              We do our best work with SaaS and app teams past product–market
              fit. If that’s not you yet, we’ll say so on the first call.
            </p>
          </SectionHead>
          <Fit {...strategyFit} />
        </div>
      </section>

      <section className="sp-section is-close">
        <div className="vd-container">
          <SectionHead
            label="Pricing"
            title="Buy the plan,"
            highlight="or have us run it."
          >
            <p className="sp-side" style={{ maxWidth: 470 }}>
              Start with the plan — it’s yours to keep. Most teams then ask us
              to run it with them.
            </p>
          </SectionHead>
          <PriceCards prices={strategyPrices} />
          <PolicyBar label="Not sure yet?">
            <p>Start with the free growth audit. Your quote comes with it.</p>
            <Link
              href={`/contact?service=${encodeURIComponent(page.name)}`}
            >
              Get a sample plan (PDF) <ArrowRight width={16} height={16} />
            </Link>
          </PolicyBar>
        </div>
      </section>

      <Faq label="FAQ" items={strategyFaqs} />
      <FinalCta
        label="Your next step"
        title="Find out where your"
        highlight="next dollar should go."
        body="Get a free growth audit — funnel, channels and AI visibility — with the three moves we’d make first. You keep it either way."
        button="Get my free growth audit"
        note="Your audit is prepared personally by a senior strategist"
        service={page.name}
      >
        <OtherServices current="strategy" />
      </FinalCta>
    </main>
  );
}
