import type { FooterLinkGroup, NavLink } from "@/types/navigation";

// Navbar links, in the same order as the reference (ICPCM) site.
// "/#themes" (call for papers) and "/#dates" jump to those sections on the home page.
export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Call for Papers", href: "/#themes" },
  { label: "Speakers", href: "/speakers" },
  { label: "Sponsorship", href: "/sponsorship" },
  { label: "Dates", href: "/#dates" },
  { label: "Schedule", href: "/schedule" },
  { label: "Committee", href: "/committee" },
  { label: "Publications", href: "/publications" },
  {
    label: "Venue",
    href: "/venue",
    children: [
      { label: "Venue & Travel", href: "/venue" },
      { label: "Accommodation", href: "/accommodation" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

// Pages that start with a full-bleed hero: the navbar sits transparently over it there.
export const heroPaths: string[] = ["/"];

// Shown as a button in the mobile menu (on desktop it lives in the hero).
export const registerLink: NavLink = { label: "Register", href: "/register" };

export const footerLinkGroups: FooterLinkGroup[] = [
  {
    title: "Quick Links",
    links: [
      { label: "About Conference", href: "/#about" },
      { label: "Call for Papers", href: "/#themes" },
      { label: "Important Dates", href: "/#dates" },
      { label: "Sponsorship", href: "/sponsorship" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Venue", href: "/venue" },
      { label: "Accommodation", href: "/accommodation" },
      { label: "Register", href: "/register" },
      { label: "Publications", href: "/publications" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
];
