import { siteConfig } from "@/config/site";
import { submissionFormUrl } from "@/data/submission";
import type { HeroAction } from "@/types/hero";

export const heroActions: HeroAction[] = [
  {
    label: "Abstract Submission",
    href: "/submission",
    variant: "crimson",
    live: submissionFormUrl !== null,
  },
  {
    label: "Register Now",
    href: "/register",
    variant: "light",
  },
];

// Hero background: a single photo of the NIT Rourkela main building.
// Source: Wikimedia Commons, "National Institute of Technology Rourkela main
// building.jpg" by Sri Sankalpa Mishra (taken January 2026), CC BY-SA 4.0,
// lightly colour-graded — the licence requires the credit shown on the hero.
export const heroImage = {
  src: "/images/hero/nit-main-building-hero.webp",
  alt: "Main building of NIT Rourkela",
  credit: "Photo: Sri Sankalpa Mishra, CC BY-SA 4.0 (edited)",
  creditHref:
    "https://commons.wikimedia.org/wiki/File:National_Institute_of_Technology_Rourkela_main_building.jpg",
};

export const photoGalleryHref = "#";

export const heroMarqueeItems: string[] = [
  `Partner Society: ${siteConfig.partnerSociety.name}, ${siteConfig.partnerSociety.chapter}`,
  `${siteConfig.venue}`,
  `${siteConfig.shortName} ${siteConfig.year}`,
  `${siteConfig.title}`,
  `${siteConfig.organizer.department}, ${siteConfig.venue}`,
];
