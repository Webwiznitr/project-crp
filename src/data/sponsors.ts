import type { Sponsor } from "@/types/sponsors";

export const sponsorsIntro =
  "We are proud to be supported by leading industry innovators and research organisations.";

// TODO: replace the placeholders with confirmed sponsors. Put logos (.webp or .png
// with transparent background, ~400px wide, < 100 KB) in public/images/sponsors/.
export const sponsors: Sponsor[] = Array.from({ length: 6 }, (_, i) => ({
  name: `Sponsor ${i + 1}`,
}));

// TODO: set the technical partner once confirmed.
export const technicalPartner: Sponsor = { name: "Technical Partner" };

export const sponsorCallToAction = {
  title: "Become a Sponsor",
  description:
    "Showcase your organisation to researchers, engineers and industry leaders working on slope stability across geotechnical, transportation and mining sectors.",
  label: "Contact the Organisers",
};
