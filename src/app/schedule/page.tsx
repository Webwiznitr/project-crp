import type { Metadata } from "next";

import { ScheduleSection } from "@/components/sections/schedule/schedule-section";
import { JsonLd } from "@/components/shared/json-ld";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const title = "Schedule";
const path = "/schedule";

export const metadata: Metadata = pageMetadata({
  title,
  description:
    "Tentative day-wise programme of CRP SLOPE 2027 at NIT Rourkela: keynote lectures, technical sessions, paper presentations, panel discussions and industry interactions.",
  path,
});

export default function SchedulePage() {
  return (
    <div className="pt-16 sm:pt-20">
      <JsonLd data={breadcrumbJsonLd(title, path)} />
      <ScheduleSection headingAs="h1" />
    </div>
  );
}
