import { siteConfig } from "@/config/site";
import { submissionFormUrl } from "@/data/submission";
import type { HeroAction } from "@/types/hero";
import type { ImageSlide } from "@/types/media";

export const heroActions: HeroAction[] = [
  {
    label: "Paper Submission",
    href: "/submission",
    variant: "solid",
    // The LIVE tag shows only once the submission form link is set.
    live: submissionFormUrl !== null,
  },
  { label: "Conference Schedule", href: "/schedule", variant: "solid" },
  { label: "Register Now", href: "/register", variant: "outline" },
];

// Background slideshow: each photo holds for 2s, then slides left to the next.
// Add compressed photos (.webp, < 500 KB, ~1920px wide) to public/images/hero/
// and list them here, e.g. { src: "/images/hero/01.webp", alt: "Conference hall" }.
// While empty, the hero background is plain black.
// TODO: temporary test photos — replace with the final conference photos.
export const heroSlides: ImageSlide[] = [
  { src: "/images/hero/campus.webp", alt: "NIT Rourkela main building" },
  { src: "/images/hero/event.webp", alt: "Previous event at NIT Rourkela" },
];

// TODO: replace "#" with the real photo gallery link (e.g. a Google Drive folder).
export const photoGalleryHref = "#";

// Text in the scrolling red strip under the hero.
export const heroMarqueeItems: string[] = [
  `${siteConfig.venue}`,
  `${siteConfig.title} ${siteConfig.shortName}-${siteConfig.year}`,
  `${siteConfig.organizer.department}, ${siteConfig.venue}`,
  `Partner Society: ${siteConfig.partnerSociety.name}, ${siteConfig.partnerSociety.chapter}`,
];
