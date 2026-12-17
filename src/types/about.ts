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

export interface InstitutionContent {
  eyebrow: string;
  headingPrefix: string;
  headingHighlight: string;
  // Shown over the bottom of the photo
  name: string;
  nameCaption: string;
  // Year founded, shown as a badge on the photo
  established: number;
  // Short key figures shown under the text (e.g. "17" / "Academic departments")
  facts: { value: string; label: string }[];
  paragraphs: string[];
  // credit: photographer + licence, shown small on the photo when required
  image: { src: string; alt: string; credit?: string };
  action: NavLink;
}

export interface DepartmentHighlight {
  name: string;
  description: string;
  action: NavLink;
}
