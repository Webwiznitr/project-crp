import type { Metadata } from "next";

import { SpeakersSection } from "@/components/sections/speakers/speakers-section";
import { JsonLd } from "@/components/shared/json-ld";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const title = "Keynote Speakers";
const path = "/speakers";

export const metadata: Metadata = pageMetadata({
  title,
  description:
    "Keynote and invited lectures at CRP SLOPE 2027 by eminent academicians from IISc, IITs and NITs and field professionals from reputed organisations.",
  path,
});

export default function SpeakersPage() {
  return (
    <div className="pt-16 sm:pt-20">
      <JsonLd data={breadcrumbJsonLd(title, path)} />
      <SpeakersSection headingAs="h1" />
    </div>
  );
}
