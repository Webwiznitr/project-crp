// Someone delegates can contact directly, e.g. a convenor or the secretariat.
export interface ContactPerson {
  name: string;
  role: string;
  // Leave empty until confirmed; "To be announced" is shown instead.
  email?: string;
  phone?: string;
}
