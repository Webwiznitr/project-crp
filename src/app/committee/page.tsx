import type { Metadata } from "next";

import { CommitteeSection } from "@/components/sections/committee/committee-section";
import { JsonLd } from "@/components/shared/json-ld";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const title = "Organising Committee";
const path = "/committee";

export const metadata: Metadata = pageMetadata({
  title,
  description:
    "Organising committee of CRP SLOPE 2027: Patron Prof. K. Umamaheswar Rao (Director, NIT Rourkela), the Conference Chairs and the Conveners.",
  path,
});

export default function CommitteePage() {
  return (
    <div className="pt-16 sm:pt-20">
      <JsonLd data={breadcrumbJsonLd(title, path)} />
      <CommitteeSection headingAs="h1" />
    </div>
  );
}
