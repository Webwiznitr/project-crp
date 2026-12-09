import type { SubmissionStep } from "@/types/submission";

export const submissionIntro =
  "Submit your abstract through the online form below. Original, unpublished work on any of the conference themes is welcome.";

// TODO: paste the Google Form link here when it is ready, e.g.
// "https://docs.google.com/forms/d/e/XXXX/viewform". It is embedded on the page
// automatically (and also offered as "Open in a new tab"). While null, a
// "form opens soon" placeholder is shown.
export const submissionFormUrl: string | null = null;

// TODO: link to the paper/abstract template (e.g. a Google Drive .docx) when available.
export const submissionTemplateUrl: string | null = null;

export const submissionSteps: SubmissionStep[] = [
  {
    title: "Prepare your abstract",
    description: "Write it in English using the conference template.",
  },
  {
    title: "Fill the form",
    description: "Enter author details, choose a theme and upload the file.",
  },
  {
    title: "Get confirmation",
    description: "You will receive an email once the form is submitted.",
  },
];

// TODO: draft guidelines — confirm with the technical committee.
export const submissionGuidelines: string[] = [
  "Abstracts should be in English and not exceed 300 words, with up to five keywords.",
  "Submissions must be original and not published or under review elsewhere.",
  "Choose the conference theme that best matches your work in the form.",
  "Accepted authors will be invited to submit a full paper by the deadline.",
  "At least one author of each accepted paper must register for the conference.",
];
