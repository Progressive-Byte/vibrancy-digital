export const siteConfig = {
  name: "Vibrancy Digital",
  title: "Vibrancy Digital — Growth marketing for SaaS, apps & software",
  description:
    "Vibrancy Digital is the growth partner for SaaS, apps and software companies. SEO, paid ads, content and AI search visibility — run as one engine and measured in revenue.",
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://vibrancydigital.com"
  ).replace(/\/+$/, ""),
  email: "hello@vibrancydigital.com",
  /** Calendar link (Cal.com, Calendly…). Empty until one is set. */
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL ?? "",
  locale: "en_US",
  keywords: [
    "Vibrancy Digital",
    "growth marketing agency",
    "SaaS marketing agency",
    "app marketing agency",
    "digital marketing strategy",
    "SEO",
    "paid ads",
    "content marketing",
    "marketing automation",
    "AI marketing",
    "AI search visibility",
    "generative engine optimization",
  ],
};
