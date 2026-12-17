import type { Metadata } from "next";

import { VenueSection } from "@/components/sections/venue/venue-section";
import { JsonLd } from "@/components/shared/json-ld";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const title = "Venue & Travel";
const path = "/venue";

export const metadata: Metadata = pageMetadata({
  title,
  description:
    "CRP SLOPE 2027 venue: Department of Civil Engineering, NIT Rourkela, Odisha 769008. How to reach Rourkela by rail, air and road, and places to visit.",
  path,
});

export default function VenuePage() {
  return (
    <div className="pt-16 sm:pt-20">
      <JsonLd data={breadcrumbJsonLd(title, path)} />
      <VenueSection headingAs="h1" />
    </div>
  );
}
