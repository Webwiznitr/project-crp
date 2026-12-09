export interface Speaker {
  name: string;
  designation: string;
  // Path under public/, e.g. "/images/speakers/jane-doe.webp". Blank avatar while missing.
  photo?: string;
}
