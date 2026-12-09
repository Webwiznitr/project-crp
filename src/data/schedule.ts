import type { ScheduleDay } from "@/types/schedule";

export const scheduleIntro =
  "Three days of keynote lectures, technical sessions and discussions. The detailed programme with speakers and paper slots will be published closer to the conference.";

// TODO: tentative draft — replace with the programme approved by the committee.
export const scheduleDays: ScheduleDay[] = [
  {
    date: "2027-02-19",
    theme: "Inauguration & Foundations",
    sessions: [
      {
        start: "08:00",
        end: "09:30",
        title: "Registration & Welcome Kit",
        kind: "ceremony",
        venue: "Registration Desk",
      },
      {
        start: "09:30",
        end: "10:30",
        title: "Inaugural Ceremony",
        kind: "ceremony",
        venue: "Main Auditorium",
      },
      { start: "10:30", end: "11:00", title: "High Tea", kind: "break" },
      {
        start: "11:00",
        end: "12:00",
        title: "Keynote Lecture I",
        kind: "keynote",
        venue: "Main Auditorium",
      },
      {
        start: "12:00",
        end: "13:30",
        title: "Technical Session I — Slope Analysis & Modelling",
        kind: "technical",
        venue: "Seminar Halls",
      },
      { start: "13:30", end: "14:30", title: "Lunch", kind: "break" },
      {
        start: "14:30",
        end: "16:00",
        title: "Technical Session II — Landslide Hazard & Risk",
        kind: "technical",
        venue: "Seminar Halls",
      },
      { start: "16:00", end: "16:30", title: "Tea Break", kind: "break" },
      {
        start: "16:30",
        end: "17:30",
        title: "Invited Talk",
        kind: "keynote",
        venue: "Main Auditorium",
      },
      { start: "18:30", title: "Cultural Evening", kind: "social" },
    ],
  },
  {
    date: "2027-02-20",
    theme: "Transportation & Mining Slopes",
    sessions: [
      {
        start: "09:30",
        end: "10:30",
        title: "Keynote Lecture II",
        kind: "keynote",
        venue: "Main Auditorium",
      },
      { start: "10:30", end: "11:00", title: "Tea Break", kind: "break" },
      {
        start: "11:00",
        end: "13:00",
        title: "Technical Session III — Highway & Railway Slopes",
        kind: "technical",
        venue: "Seminar Halls",
      },
      { start: "13:00", end: "14:00", title: "Lunch", kind: "break" },
      {
        start: "14:00",
        end: "15:30",
        title: "Technical Session IV — Mine Slopes & Waste Dumps",
        kind: "technical",
        venue: "Seminar Halls",
      },
      { start: "15:30", end: "16:00", title: "Tea Break", kind: "break" },
      {
        start: "16:00",
        end: "17:30",
        title: "Panel Discussion — Industry Perspectives",
        kind: "panel",
        venue: "Main Auditorium",
      },
      { start: "19:30", title: "Conference Dinner", kind: "social" },
    ],
  },
  {
    date: "2027-02-21",
    theme: "Monitoring, Resilience & Closing",
    sessions: [
      {
        start: "09:30",
        end: "10:30",
        title: "Keynote Lecture III",
        kind: "keynote",
        venue: "Main Auditorium",
      },
      { start: "10:30", end: "11:00", title: "Tea Break", kind: "break" },
      {
        start: "11:00",
        end: "13:00",
        title: "Technical Session V — Monitoring & Stabilisation",
        kind: "technical",
        venue: "Seminar Halls",
      },
      { start: "13:00", end: "14:00", title: "Lunch", kind: "break" },
      {
        start: "14:00",
        end: "15:00",
        title: "Best Paper Presentations",
        kind: "technical",
        venue: "Main Auditorium",
      },
      {
        start: "15:00",
        end: "16:00",
        title: "Valedictory Ceremony & Awards",
        kind: "ceremony",
        venue: "Main Auditorium",
      },
    ],
  },
];
