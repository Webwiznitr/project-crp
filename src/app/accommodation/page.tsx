import type { Metadata } from "next";

import { AccommodationSection } from "@/components/sections/accommodation/accommodation-section";
import { JsonLd } from "@/components/shared/json-ld";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const title = "Accommodation";
const path = "/accommodation";

export const metadata: Metadata = pageMetadata({
  title,
  description:
    "Stay for CRP SLOPE 2027 delegates: limited rooms in the NIT Rourkela Institute Guest House on a sharing basis, plus hotels in Rourkela city.",
  path,
});

export default function AccommodationPage() {
  return (
    <div className="pt-16 sm:pt-20">
      <JsonLd data={breadcrumbJsonLd(title, path)} />
      <AccommodationSection headingAs="h1" />
    </div>
  );
}
