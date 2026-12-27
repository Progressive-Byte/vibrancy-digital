import type { Metadata } from "next";
import { AiSpotlight } from "@/components/landing/ai-spotlight";
import { Faq } from "@/components/landing/faq";
import { FinalCta } from "@/components/landing/final-cta";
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
import { getCopy, getSite } from "@/lib/cms";
import { siteConfig } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = (await getCopy("home")).seo;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      siteName: siteConfig.name,
      url: "/",
      title,
      description,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function Home() {
  const [{ services, testimonials, homeFaqs }, copy] = await Promise.all([
    getSite(),
    getCopy("home"),
  ]);
  return (
    <main>
      <Hero copy={copy.hero} />
      <LogoStrip />
      <Positioning />
      <ServicesCarousel
        copy={copy.services}
        services={services.map(
          // The carousel runs in the browser: leave the page copy behind.
          (service) => ({
            ...service,
            hero: undefined,
            seo: undefined,
            prices: undefined,
            faqs: undefined,
          }),
        )}
      />
      <SelectedWork />
      <AiSpotlight copy={copy.ai} />
      <Results />
      <ProcessStaircase copy={copy.process} />
      <Partners />
      <WhyVibrancy />
      <Team />
      <Testimonials items={testimonials} copy={copy.reviews} />
      <Insights />
      <Faq {...copy.faq} items={homeFaqs} />
      <FinalCta {...copy.cta} />
    </main>
  );
}
