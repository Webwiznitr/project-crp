import { Briefcase, Building2, GraduationCap } from "lucide-react";

import { siteConfig } from "@/config/site";
import type {
  FeeCategory,
  PaymentDetail,
  RegistrationStep,
} from "@/types/registration";

// TODO: everything below is a draft — replace with the organising committee's
// confirmed fees, notes, bank details and registration form link.

export const registrationIntro = `Join researchers, engineers and practitioners at ${siteConfig.venue} for ${siteConfig.shortName} ${siteConfig.year}.`;

export const registrationSteps: RegistrationStep[] = [
  {
    title: "Choose your category",
    description: "Find the fee that applies to you below.",
  },
  {
    title: "Pay the fee",
    description: "Transfer the amount by bank transfer or UPI.",
  },
  {
    title: "Submit the form",
    description: "Fill in the registration form with your payment details.",
  },
];

export const feeCategories: FeeCategory[] = [
  {
    title: "Student Delegates",
    description: "Research scholars and students pursuing higher studies",
    icon: GraduationCap,
  },
  {
    title: "Faculty Delegates",
    description: "Academicians and faculty members from institutions",
    icon: Briefcase,
    featured: true,
  },
  {
    title: "Industry Delegates",
    description: "Professionals from industry and organisations",
    icon: Building2,
  },
];

export const registrationNotes: string[] = [
  `Mode of participation: ${siteConfig.mode} (in person at ${siteConfig.venue} or online).`,
  "Registration fees include the conference kit, working lunch and refreshments for in-person delegates.",
  "Lodging and boarding are not included in the registration fee.",
  "At least one author of each accepted paper must register for the paper to be published.",
  "After payment, complete your registration using the registration form.",
];

export const paymentDetails: PaymentDetail[] = [
  { label: "Account Name" },
  { label: "Account No.", copyable: true },
  { label: "Bank" },
  { label: "Branch" },
  { label: "IFSC Code", copyable: true },
  { label: "UPI ID", copyable: true },
];

// Link to the registration form (e.g. a Google Form). While null the button
// shows "Registration opens soon" and is disabled.
export const registrationFormUrl: string | null = null;
