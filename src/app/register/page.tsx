import type { Metadata } from "next";

import { RegistrationSection } from "@/components/sections/registration/registration-section";
import { JsonLd } from "@/components/shared/json-ld";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const title = "Registration & Fees";
const path = "/register";

export const metadata: Metadata = pageMetadata({
  title,
  description:
    "CRP SLOPE 2027 registration fees for students, academic/research and industry/government professionals, IGS members and non-members, offline and online. GST included.",
  path,
});

export default function RegisterPage() {
  return (
    <div className="pt-16 sm:pt-20">
      <JsonLd data={breadcrumbJsonLd(title, path)} />
      <RegistrationSection headingAs="h1" />
    </div>
  );
}
