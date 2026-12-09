import type { Metadata } from "next";

import { SpeakersSection } from "@/components/sections/speakers/speakers-section";

export const metadata: Metadata = {
  title: "Speakers",
};

export default function SpeakersPage() {
  return (
    <div className="pt-16 sm:pt-20">
      <SpeakersSection headingAs="h1" />
    </div>
  );
}
