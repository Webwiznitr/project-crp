import type { CommitteeGroup, CommitteeMember } from "@/types/committee";

const tba = (role?: string): CommitteeMember => ({
  name: "To be announced",
  role,
});

// TODO: replace the placeholders with the confirmed committee. Put square photos
// (.webp, ~400×400, < 150 KB) in public/images/committee/ and set `photo`.
export const committeeGroups: CommitteeGroup[] = [
  {
    title: "Conference Core Committee",
    layout: "grid",
    rows: [2, 3],
    members: [
      tba("Chief Patron"),
      tba("Conference Chairman"),
      tba("Convenor"),
      tba("Convenor"),
      tba("Convenor"),
    ],
  },
  {
    title: "Chief Advisors",
    layout: "grid",
    members: [tba("Chief Advisor"), tba("Chief Advisor")],
  },
  {
    title: "Organizing Committee",
    layout: "carousel",
    members: Array.from({ length: 8 }, () => tba()),
  },
];
