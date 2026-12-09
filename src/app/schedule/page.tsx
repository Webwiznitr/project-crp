import type { Metadata } from "next";

import { ScheduleSection } from "@/components/sections/schedule/schedule-section";

export const metadata: Metadata = {
  title: "Schedule",
};

export default function SchedulePage() {
  return (
    <div className="pt-16 sm:pt-20">
      <ScheduleSection headingAs="h1" />
    </div>
  );
}
