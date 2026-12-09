export interface CommitteeMember {
  name: string;
  // Shown as a small badge, e.g. "Chief Patron", "Convenor".
  role?: string;
  // e.g. "Director, NIT Rourkela".
  affiliation?: string;
  // Path under public/, e.g. "/images/committee/jane-doe.webp". Blank avatar while missing.
  photo?: string;
}

export interface CommitteeGroup {
  title: string;
  // "grid": centred rows of cards; "carousel": one sliding row (for long lists).
  layout: "grid" | "carousel";
  // Grid only: split the members into rows of these sizes, e.g. [2, 3].
  rows?: number[];
  members: CommitteeMember[];
}
