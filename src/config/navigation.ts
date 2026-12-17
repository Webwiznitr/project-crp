import type { FooterLinkGroup, NavLink } from "@/types/navigation";

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/#about" },
  { label: "Dates", href: "/dates" },
  { label: "Abstract Submission", href: "/submission" },
  { label: "Register", href: "/register" },
  { label: "Speakers", href: "/speakers" },
  { label: "Sponsorship", href: "/sponsorship" },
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

// Shown as a highlighted button at the foot of the mobile menu (so it is left
// out of the mobile link list); on desktop it is a normal navbar link.
export const registerLink: NavLink = { label: "Register", href: "/register" };

export const footerLinkGroups: FooterLinkGroup[] = [
  {
    title: "Quick Links",
    links: [
      { label: "About Conference", href: "/#about" },
      { label: "Call for Papers", href: "/#themes" },
      { label: "Important Dates", href: "/dates" },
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
