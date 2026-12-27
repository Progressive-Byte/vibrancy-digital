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
import { saasFaqs, saasPrices, saasTools } from "@/lib/saas-page";
import { serviceJsonLd, serviceMetadata } from "@/lib/service-page";

const page = {
  path: "/services/saas-app-marketing",
  name: "SaaS & App Marketing",
  serviceType: "SaaS and mobile app marketing",
  title: "SaaS & app marketing, measured to payback",
  description:
    "App store optimization, paid acquisition and onboarding for SaaS and apps — run as one funnel and reported in days to payback and retention.",
};

export const metadata = serviceMetadata(page);

export default function SaasPage() {
  return (
    <main className="sp">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serviceJsonLd(page) }}
      />
      <ServiceHero
        name={page.name}
        eyebrow="SaaS & App Marketing · ASO + user acquisition"
        title="Growth measured"
        highlight="to payback, not installs."
        lead={page.description}
        cta="Get a free App Store & UA audit"
        secondary={{ label: "See how we work", href: "#how-we-start" }}
        checks={["iOS, Google Play and web", "Media from $10k a month"]}
        caption="Example for a subscription app. Your audit maps your real numbers."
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
          <SectionHead
            label="Pricing"
            title="A flat fee for the team."
            highlight="Your budget stays yours."
          >
            <p className="sp-side" style={{ maxWidth: 470 }}>
              One retainer for the work, plus your own media spend. No hidden
              markups.
            </p>
          </SectionHead>
          <PriceCards prices={saasPrices} />
          <PolicyBar label="Not sure yet?">
            <p>
              Start with the free App Store &amp; UA audit. Your quote comes
              with it.
            </p>
          </PolicyBar>
          <ToolList tools={saasTools} />
        </div>
      </section>

      <Faq label="FAQ" items={saasFaqs} />
      <FinalCta
        label="Your next step"
        title="See what your users"
        highlight="really cost you."
        body="Get a free App Store & UA audit — your store listing, paid channels and onboarding, with the three fixes we’d make first."
        field={{
          label: "Your App Store or Google Play link",
          placeholder: "Your App Store or Google Play link",
          error: "Please paste your store link or website first.",
        }}
        button="Get my free App Store & UA audit"
        note="Prepared by our ASO and paid acquisition leads — not a bot."
        service={page.name}
      >
        <OtherServices current="saas" />
      </FinalCta>
    </main>
  );
}
