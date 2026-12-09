import type { ImportantDate } from "@/types/dates";

// TODO: draft dates — replace with the dates approved by the organising committee.
// Status badges (Open / Closed / Upcoming / Completed…) update automatically from today's date.
export const importantDates: ImportantDate[] = [
  {
    title: "Last Date for Abstract Submission",
    kind: "deadline",
    date: "2026-12-31",
    label: "31 December 2026",
  },
  {
    title: "Notification of Acceptance",
    kind: "announcement",
    date: "2027-01-10",
    label: "10 January 2027",
  },
  {
    title: "Full Paper Submission",
    kind: "deadline",
    date: "2027-01-25",
    label: "25 January 2027",
  },
  {
    title: "Early Bird Registration Deadline",
    kind: "deadline",
    date: "2027-01-31",
    label: "31 January 2027",
  },
  {
    title: "Conference Days",
    kind: "event",
    date: "2027-02-19",
    endDate: "2027-02-21",
    label: "19 – 21 February 2027",
  },
];
