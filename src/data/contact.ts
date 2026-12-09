import type { ContactPerson } from "@/types/contact";

export const contactIntro =
  "Questions about papers, registration, sponsorship or travel? Get in touch with the organising team — we are happy to help.";

// TODO: replace with the confirmed contact persons, emails and phone numbers.
export const contactPersons: ContactPerson[] = [
  { name: "To be announced", role: "Convenor" },
  { name: "To be announced", role: "Convenor" },
  { name: "To be announced", role: "Conference Secretariat" },
];

// Subjects offered in the "Write to us" form.
export const contactSubjects: string[] = [
  "General enquiry",
  "Paper submission",
  "Registration & payment",
  "Sponsorship",
  "Travel & accommodation",
];
