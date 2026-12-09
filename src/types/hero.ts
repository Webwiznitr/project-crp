export interface HeroAction {
  label: string;
  href: string;
  variant: "solid" | "outline";
  // Shows a pulsing "LIVE" pill on the button (e.g. while submissions are open).
  live?: boolean;
}
