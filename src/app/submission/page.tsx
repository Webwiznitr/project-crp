import type { Metadata } from "next";

import { SubmissionSection } from "@/components/sections/submission/submission-section";

export const metadata: Metadata = {
  title: "Abstract Submission",
};

export default function SubmissionPage() {
  return (
    <div className="pt-16 sm:pt-20">
      <SubmissionSection headingAs="h1" />
    </div>
  );
}
