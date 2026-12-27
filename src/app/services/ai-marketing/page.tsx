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
import { aiFaqs, aiPrices, aiTools } from "@/lib/ai-page";
import { serviceJsonLd, serviceMetadata } from "@/lib/service-page";

const page = {
  path: "/services/ai-marketing",
  name: "AI Marketing",
  serviceType: "Generative engine optimization and AI agents",
  title: "AI marketing: GEO and AI agents",
  description:
    "Get on the shortlist when buyers ask ChatGPT, Perplexity and Google AI — and put AI agents to work, with people approving every step.",
};

export const metadata = serviceMetadata(page);

export default function AiMarketingPage() {
  return (
    <main className="sp">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serviceJsonLd(page) }}
      />
      <ServiceHero
        name={page.name}
        eyebrow="AI Marketing · GEO + AI agents"
        title="Be the answer"
        highlight="AI recommends."
        lead={page.description}
        cta="Run a free AI visibility check"
        secondary={{ label: "See our method", href: "#scorecard" }}
        checks={["Method published, no hype", "No guaranteed mentions"]}
        caption="Illustrative answer — fictional product. Real answers vary by session."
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
          <SectionHead
            label="Pricing"
            title="Start with an audit,"
            highlight="then go monthly."
          >
            <p className="sp-side" style={{ maxWidth: 470 }}>
              The audit shows where you stand. The monthly work moves how often
              AI names you.
            </p>
          </SectionHead>
          <PriceCards prices={aiPrices} />
          <PolicyBar label="Not sure yet?">
            <p>See a real, anonymised scorecard before you decide.</p>
            {/* TODO: link the PDF itself once there is one. */}
            <Link href={`/contact?service=${encodeURIComponent(page.name)}`}>
              Get a sample scorecard (PDF) <ArrowRight width={15} height={15} />
            </Link>
          </PolicyBar>
          <ToolList label="We track" tools={aiTools} />
        </div>
      </section>

      <Faq
        label="FAQ"
        items={aiFaqs}
        helpText="Talk to our AI lead for 20 minutes. No hype, just an honest look at where you stand."
      />
      <FinalCta
        label="Your next step"
        title="See what AI says"
        highlight="about you today."
        body="Run a free AI visibility check — 20 buyer questions, your brand and two rivals, across the main AI tools."
        button="Run my free AI visibility check"
        note="Checked by a person, not just a script."
        service={page.name}
      >
        <OtherServices current="ai" />
      </FinalCta>
    </main>
  );
}
