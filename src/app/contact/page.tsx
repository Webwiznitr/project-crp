import type { Metadata } from "next";

import { ContactSection } from "@/components/sections/contact/contact-section";
import { JsonLd } from "@/components/shared/json-ld";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const title = "Contact";
const path = "/contact";

export const metadata: Metadata = pageMetadata({
  title,
  description:
    "Contact the CRP SLOPE 2027 organising team at the Department of Civil Engineering, NIT Rourkela, Odisha — email crpslope2027@nitrkl.ac.in.",
  path,
});

export default function ContactPage() {
  return (
    <div className="pt-16 sm:pt-20">
      <JsonLd data={breadcrumbJsonLd(title, path)} />
      <ContactSection headingAs="h1" />
    </div>
  );
}
