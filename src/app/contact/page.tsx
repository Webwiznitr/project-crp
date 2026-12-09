import type { Metadata } from "next";

import { ContactSection } from "@/components/sections/contact/contact-section";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <div className="pt-16 sm:pt-20">
      <ContactSection headingAs="h1" />
    </div>
  );
}
