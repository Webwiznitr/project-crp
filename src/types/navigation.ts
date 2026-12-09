export interface NavLink {
  label: string;
  href: string;
  // Optional sub-links, shown as a dropdown on desktop and indented in the mobile menu.
  children?: NavLink[];
}

export interface FooterLinkGroup {
  title: string;
  links: NavLink[];
}
