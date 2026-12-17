import type { ImportantDate } from "@/types/dates";

// Dates confirmed by the organising committee (December 2026).
// Status badges (Open / Closed / Upcoming / Completed…) update automatically from today's date.
export const importantDates: ImportantDate[] = [
  {
    title: "Opening of Extended Abstract Submission",
    kind: "announcement",
    date: "2026-12-16",
    label: "16 December 2026",
  },
  {
    title: "Deadline for Extended Abstract Submission",
    kind: "deadline",
    date: "2027-01-16",
    label: "16 January 2027",
  },
  {
    title: "Acceptance of Extended Abstract",
    kind: "announcement",
    date: "2027-01-21",
    label: "21 January 2027",
  },
  {
    title: "Opening of Registration",
    kind: "announcement",
    date: "2027-01-25",
    label: "25 January 2027",
  },
  {
    title: "Last Date of Registration",
    kind: "deadline",
    date: "2027-02-07",
    label: "07 February 2027",
  },
  {
    title: "Conference",
    kind: "event",
    date: "2027-02-19",
    endDate: "2027-02-21",
    label: "19 – 21 February 2027",
  },
];
