import type { Metadata } from "next";

import { DisciplinesTeaser } from "@/components/home/DisciplinesTeaser";
import { DownloadCta } from "@/components/home/DownloadCta";
import { FeaturePreview } from "@/components/home/FeaturePreview";
import { Hero } from "@/components/home/Hero";
import { JourneyStrip } from "@/components/home/JourneyStrip";
import { StatsBand } from "@/components/home/StatsBand";
import { reportedRelease, siteConfig } from "@/config/site";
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
    softwareVersion: `${reportedRelease.version} (release candidate)`,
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
      <StatsBand />
      <JourneyStrip />
      <FeaturePreview />
      <DisciplinesTeaser />
      <DownloadCta />
    </>
  );
}
