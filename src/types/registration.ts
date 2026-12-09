import type { LucideIcon } from "lucide-react";

export interface FeeCategory {
  title: string;
  description: string;
  icon: LucideIcon;
  // Amounts as shown, e.g. "₹3,500". "To be announced" while missing.
  earlyBird?: string;
  regular?: string;
  // Highlight this card (e.g. the most common category).
  featured?: boolean;
}

export interface PaymentDetail {
  label: string;
  // Shown "To be announced" while missing.
  value?: string;
  // Show a copy-to-clipboard button (account number, IFSC, UPI ID...).
  copyable?: boolean;
}

export interface RegistrationStep {
  title: string;
  description: string;
}
