import type { Metadata } from "next";

import { RegistrationSection } from "@/components/sections/registration/registration-section";

export const metadata: Metadata = {
  title: "Registration",
};

export default function RegisterPage() {
  return (
    <div className="pt-16 sm:pt-20">
      <RegistrationSection headingAs="h1" />
    </div>
  );
}
