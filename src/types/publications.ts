export interface PublicationOutlet {
  // Card title, e.g. "Conference Proceedings".
  title: string;
  // Badge under the title, e.g. "Springer" or "SCI-indexed, Sage Journals".
  badge: string;
  // How it is named in the statement above the cards (shown highlighted).
  mention: string;
  // Cover image under public/, e.g. "/images/publications/proceedings.webp".
  // While missing, a designed placeholder cover is shown.
  cover?: string;
  // Small line on the placeholder cover, e.g. "Proceedings of the".
  coverKicker: string;
  // Optional link (e.g. the journal's website), opened in a new tab.
  href?: string;
}
