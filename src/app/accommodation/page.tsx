import type { Metadata } from "next";

import { AccommodationSection } from "@/components/sections/accommodation/accommodation-section";

export const metadata: Metadata = {
  title: "Accommodation",
};

export default function AccommodationPage() {
  return (
    <div className="pt-16 sm:pt-20">
      <AccommodationSection headingAs="h1" />
    </div>
  );
}
