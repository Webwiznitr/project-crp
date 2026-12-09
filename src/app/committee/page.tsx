import type { Metadata } from "next";

import { CommitteeSection } from "@/components/sections/committee/committee-section";

export const metadata: Metadata = {
  title: "Committee",
};

export default function CommitteePage() {
  return (
    <div className="pt-16 sm:pt-20">
      <CommitteeSection headingAs="h1" />
    </div>
  );
}
