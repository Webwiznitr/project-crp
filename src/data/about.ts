import { siteConfig } from "@/config/site";
import type { AboutContent, DepartmentHighlight } from "@/types/about";
import type { ImageSlide } from "@/types/media";

const { shortName, year, organizer, partnerSociety } = siteConfig;

// TODO: draft text — get the final wording approved by the organising committee.
export const aboutContent: AboutContent = {
  eyebrow: "Who we are",
  heading: `About ${shortName} ${year}`,
  headingPrefix: "About",
  headingHighlight: `${shortName} ${year}`,
  paragraphs: [
    `The ${organizer.department}, ${organizer.institute}, in association with the ${partnerSociety.chapter} of the ${partnerSociety.name}, is pleased to announce the ${siteConfig.fullName} (${shortName} ${year}). Slope failures along highways, railway corridors, open-cast mines, embankments and hilly terrain continue to cause loss of life, damage to infrastructure and disruption of essential services. The conference aims to provide a common platform for researchers, practising engineers, mining professionals, policy makers and students to share recent advances in slope investigation, analysis, monitoring, stabilisation and risk management. Through keynote lectures, technical sessions and discussions, ${shortName} ${year} will strengthen collaboration between academia, industry and government agencies, and encourage sustainable, resilient solutions to slope stability challenges across India.`,
  ],
  primaryAction: { label: "Learn More", href: "/#themes" },
  secondaryAction: { label: "Meet the Committee", href: "/committee" },
};

// Photos for the About carousel: each one slowly zooms in, then slides to the next.
// Add compressed photos (.webp, < 500 KB) to public/images/about/ and list them here.
// While empty, blank placeholder panels are shown.
export const aboutSlides: ImageSlide[] = [
  { src: "/images/about/award.webp", alt: "Award ceremony at NIT Rourkela" },
  { src: "/images/about/delegates.webp", alt: "Delegates at a workshop" },
  {
    src: "/images/about/session.webp",
    alt: "Inaugural session of a conference",
  },
];

export const departmentHighlight: DepartmentHighlight = {
  name: organizer.department,
  description:
    "NIT Rourkela's Department of Civil Engineering is a leading centre for teaching and research, with strong expertise in geotechnical, transportation, structural, water resources and environmental engineering.",
  action: { label: "Visit Department", href: "https://www.nitrkl.ac.in/CE/" },
};
