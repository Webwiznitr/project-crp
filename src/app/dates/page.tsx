import type { Metadata } from "next";

import { DatesSection } from "@/components/sections/dates/dates-section";
import { JsonLd } from "@/components/shared/json-ld";
import { keyDates, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const title = "Important Dates";
const path = "/dates";

export const metadata: Metadata = pageMetadata({
  title,
  description: `Important dates for CRP SLOPE 2027: abstracts due ${keyDates.abstractDeadline?.label}, acceptance ${keyDates.acceptance?.label}, registration opens ${keyDates.registrationOpens?.label}, conference ${keyDates.conference?.label}.`,
  path,
});

export default function DatesPage() {
  return (
    <div className="pt-16 sm:pt-20">
      <JsonLd data={breadcrumbJsonLd(title, path)} />
      <DatesSection headingAs="h1" />
    </div>
  );
}
