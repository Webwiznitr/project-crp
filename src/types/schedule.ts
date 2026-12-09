export type SessionKind =
  "ceremony" | "keynote" | "technical" | "panel" | "break" | "social";

export interface ScheduleSession {
  // 24-hour times, e.g. "09:30".
  start: string;
  end?: string;
  title: string;
  kind: SessionKind;
  // Speaker, chair or short detail; "To be announced" if left empty for talks.
  detail?: string;
  venue?: string;
}

export interface ScheduleDay {
  // ISO date, e.g. "2027-02-19".
  date: string;
  theme: string;
  sessions: ScheduleSession[];
}
