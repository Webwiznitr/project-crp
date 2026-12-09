import { siteConfig } from "@/config/site";
import type { Speaker } from "@/types/speakers";

export const speakersIntro = `Eminent scientists, professors and industry leaders participating in ${siteConfig.shortName} ${siteConfig.year}.`;

// TODO: replace the placeholders with confirmed speakers. Put square photos
// (.webp, ~600×600, < 200 KB) in public/images/speakers/ and set `photo`.
export const speakers: Speaker[] = Array.from({ length: 6 }, () => ({
  name: "To be announced",
  designation: "Invited Speaker",
}));
