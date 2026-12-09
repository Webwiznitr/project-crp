import type { LucideIcon } from "lucide-react";

export interface AccommodationDetail {
  label: string;
  // Leave empty until confirmed; "To be announced" is shown instead.
  value?: string;
}

export interface AccommodationOption {
  title: string;
  // Short tag on the card, e.g. "On campus".
  tag: string;
  location: string;
  icon: LucideIcon;
  description: string;
  details: AccommodationDetail[];
}
