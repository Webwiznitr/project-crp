import type { PublicationOutlet } from "@/types/publications";

// TODO: replace with the confirmed publisher/journal once announced, e.g.
// mention: "Conference proceedings (Springer)", badge: "Springer",
// and add cover images to public/images/publications/.
export const publicationOutlets: PublicationOutlet[] = [
  {
    title: "Journal Special Issue",
    badge: "Journal to be announced",
    mention: "a special issue of a reputed peer-reviewed journal",
    coverKicker: "Special Issue",
  },
  {
    title: "Conference Proceedings",
    badge: "Publisher to be announced",
    mention: "the conference proceedings",
    coverKicker: "Proceedings of the",
  },
];

// Sentence above the cards; the outlets' `mention`s are inserted (highlighted) at the end.
export const publicationsStatement = {
  before:
    "Selected manuscripts, based on their quality as determined by the conference technical committee, will be published in",
  after: "subject to acceptance after peer review.",
};
