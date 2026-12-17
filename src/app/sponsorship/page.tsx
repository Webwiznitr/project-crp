import type { Metadata } from "next";

import { SponsorshipSection } from "@/components/sections/sponsorship/sponsorship-section";
import { JsonLd } from "@/components/shared/json-ld";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const title = "Sponsorship";
const path = "/sponsorship";

export const metadata: Metadata = pageMetadata({
  title,
  description:
    "Sponsor CRP SLOPE 2027 at NIT Rourkela and reach researchers, engineers and industry leaders in geotechnical, transportation and mining engineering.",
  path,
});

export default function SponsorshipPage() {
  return (
    <div className="pt-16 sm:pt-20">
      <JsonLd data={breadcrumbJsonLd(title, path)} />
      <SponsorshipSection headingAs="h1" />
    </div>
  );
}
