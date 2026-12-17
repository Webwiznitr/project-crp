import type { Metadata } from "next";

import { SubmissionSection } from "@/components/sections/submission/submission-section";
import { JsonLd } from "@/components/shared/json-ld";
import { keyDates, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const title = "Abstract Submission";
const path = "/submission";

export const metadata: Metadata = pageMetadata({
  title,
  description: `Call for papers: submit extended abstracts to CRP SLOPE 2027 on slope stability, tailing dams, mine slopes, modelling, climate resilience and AI in geotechnics. Deadline ${keyDates.abstractDeadline?.label}.`,
  path,
});

export default function SubmissionPage() {
  return (
    <div className="pt-16 sm:pt-20">
      <JsonLd data={breadcrumbJsonLd(title, path)} />
      <SubmissionSection headingAs="h1" />
    </div>
  );
}
