export interface Sponsor {
  name: string;
  // Path under public/, e.g. "/images/sponsors/acme.webp". Blank slot while missing.
  logo?: string;
  // Sponsor's website, opened in a new tab.
  href?: string;
}
