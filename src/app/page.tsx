import type { Metadata } from "next";

import { DisciplineIndex } from "@/components/home/DisciplineIndex";
import { DownloadCta } from "@/components/home/DownloadCta";
import { Hero } from "@/components/home/Hero";
import { HowSteps } from "@/components/home/HowSteps";
import { JourneyStrip } from "@/components/home/JourneyStrip";
import { StatsBand } from "@/components/home/StatsBand";
import { WhyDevLaunch } from "@/components/home/WhyDevLaunch";
import { ProductTour } from "@/components/product/ProductTour";
import { siteConfig } from "@/config/site";
import { getSiteUrl, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: siteConfig.title,
  description: siteConfig.description,
  path: "/",
});

export default function HomePage() {
  const siteUrl = getSiteUrl();
  const websiteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteUrl,
    description: siteConfig.description,
    inLanguage: "en",
  };
  const appLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: siteConfig.name,
    operatingSystem: "Windows 10, Windows 11",
    applicationCategory: "DeveloperApplication",
    description: siteConfig.description,
    url: `${siteUrl}/download`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appLd) }}
      />
      <Hero />
      <JourneyStrip />
      <ProductTour />
      <DisciplineIndex />
      <StatsBand />
      <HowSteps />
      <WhyDevLaunch />
      <DownloadCta />
    </>
  );
}
