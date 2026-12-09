import type { NavLink } from "@/types/navigation";

export interface AboutContent {
  eyebrow: string;
  // Full heading (for reference/SEO); rendered as prefix + highlighted part.
  heading: string;
  headingPrefix: string;
  headingHighlight: string;
  paragraphs: string[];
  primaryAction: NavLink;
  secondaryAction: NavLink;
}

export interface DepartmentHighlight {
  name: string;
  description: string;
  action: NavLink;
}
