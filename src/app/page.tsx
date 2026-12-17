import type { Metadata } from "next";

import { AboutSection } from "@/components/sections/about/about-section";
import { HeroSection } from "@/components/sections/hero/hero-section";
import { ThemesSection } from "@/components/sections/themes/themes-section";
import { CommitteeSection } from "@/components/sections/committee/committee-section";
import { PublicationsSection } from "@/components/sections/publications/publications-section";
import { JsonLd } from "@/components/shared/json-ld";
import { siteConfig } from "@/config/site";
import { eventJsonLd, keyDates, pageMetadata } from "@/lib/seo";

const deadline = keyDates.abstractDeadline?.label;

export const metadata: Metadata = pageMetadata({
  description: `National conference on slope stability in geotechnical, transportation and mining applications, ${siteConfig.dates} at ${siteConfig.venue} (${siteConfig.mode.toLowerCase()}).${deadline ? ` Submit extended abstracts by ${deadline}.` : ""}`,
  path: "/",
});

export default function Home() {
  return (
    <>
      <JsonLd data={eventJsonLd()} />
      <HeroSection />
      <AboutSection />
      <ThemesSection />
      <CommitteeSection />
      <PublicationsSection />
    </>
  );
}
