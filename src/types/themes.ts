import type { LucideIcon } from "lucide-react";

export interface ConferenceTheme {
  title: string;
  icon: LucideIcon;
  // Which line drawing the card shows (see sections/themes/theme-figure.tsx).
  figure: "embankment" | "open-pit" | "mesh" | "monitoring" | "network";
  topics: string[];
}
