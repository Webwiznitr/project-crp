import type { Metadata } from "next";

import { VenueSection } from "@/components/sections/venue/venue-section";

export const metadata: Metadata = {
  title: "Venue",
};

export default function VenuePage() {
  return (
    <div className="pt-16 sm:pt-20">
      <VenueSection headingAs="h1" />
    </div>
  );
}
