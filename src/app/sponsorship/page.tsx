import type { Metadata } from "next";

import { SponsorshipSection } from "@/components/sections/sponsorship/sponsorship-section";

export const metadata: Metadata = {
  title: "Sponsorship",
};

export default function SponsorshipPage() {
  return (
    <div className="pt-16 sm:pt-20">
      <SponsorshipSection headingAs="h1" />
    </div>
  );
}
