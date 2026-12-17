import type { Metadata } from "next";

import { PublicationsSection } from "@/components/sections/publications/publications-section";
import { JsonLd } from "@/components/shared/json-ld";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const title = "Publications";
const path = "/publications";

export const metadata: Metadata = pageMetadata({
  title,
  description:
    "Publication plans for CRP SLOPE 2027: the organising committee is in contact with publishers for book chapters, conference proceedings or a journal special issue.",
  path,
});

export default function PublicationsPage() {
  return (
    <div className="pt-16 sm:pt-20">
      <JsonLd data={breadcrumbJsonLd(title, path)} />
      <PublicationsSection headingAs="h1" />
    </div>
  );
}
