import type { Metadata } from "next";

import { PublicationsSection } from "@/components/sections/publications/publications-section";

export const metadata: Metadata = {
  title: "Publications",
};

export default function PublicationsPage() {
  return (
    <div className="pt-16 sm:pt-20">
      <PublicationsSection headingAs="h1" />
    </div>
  );
}
