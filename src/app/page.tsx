import type { Metadata } from "next";
import { AiSpotlight } from "@/components/landing/ai-spotlight";
import { Faq } from "@/components/landing/faq";
import { FinalCta } from "@/components/landing/final-cta";
import { Footer } from "@/components/landing/footer";
import { Hero } from "@/components/landing/hero";
import { Insights } from "@/components/landing/insights";
import { LogoStrip, Positioning } from "@/components/landing/intro-sections";
import { Partners } from "@/components/landing/partners";
import { ProcessStaircase } from "@/components/landing/process-staircase";
import { Results } from "@/components/landing/results";
import { SelectedWork } from "@/components/landing/selected-work";
import { ServicesCarousel } from "@/components/landing/services-carousel";
import { Team } from "@/components/landing/team";
import { Testimonials } from "@/components/landing/testimonials";
import { WhyVibrancy } from "@/components/landing/why-vibrancy";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: siteConfig.title },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    url: "/",
    title: siteConfig.title,
    description: siteConfig.description,
  },
};

export default function Home() {
  return (
    <main>
      <Hero />
      <LogoStrip />
      <Positioning />
      <ServicesCarousel />
      <SelectedWork />
      <AiSpotlight />
      <Results />
      <ProcessStaircase />
      <Partners />
      <WhyVibrancy />
      <Team />
      <Testimonials />
      <Insights />
      <Faq />
      <FinalCta />
      <Footer />
    </main>
  );
}
