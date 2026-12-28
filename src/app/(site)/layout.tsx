import type { Metadata, Viewport } from "next";
import { DM_Sans } from "next/font/google";
import { JsonLd } from "@/components/json-ld";
import { Footer } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { getCopy } from "@/lib/cms";
import { siteConfig } from "@/lib/site";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  axes: ["opsz"],
  subsets: ["latin"],
});

const themeScript = `(function(){var d=document.documentElement;try{var t=localStorage.getItem('vd-theme');if(t==='dark'||t==='light')d.setAttribute('data-vd',t)}catch(e){}if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||location.pathname!=='/'||location.hash.length>1)return;d.classList.add('vh-hold');setTimeout(function(){if(!window.__vdOK)d.classList.remove('vh-hold')},2500)})();`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5f7fb",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { menu } = await getCopy("menu");
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${dmSans.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <SiteHeader menu={menu} />
        {children}
        <Footer />
        <JsonLd />
      </body>
    </html>
  );
}
