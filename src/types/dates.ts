// How an entry's status badge is worked out from today's date:
//  deadline      Open → Closing soon (last 14 days) → Closed
//  announcement  Upcoming → Announced
//  event         Upcoming → Ongoing → Completed
export type ImportantDateKind = "deadline" | "announcement" | "event";

export interface ImportantDate {
  title: string;
  kind: ImportantDateKind;
  // ISO dates (YYYY-MM-DD), compared in Indian Standard Time.
  date: string;
  endDate?: string;
  // Text shown on the card, e.g. "31 December 2026".
  label: string;
}
