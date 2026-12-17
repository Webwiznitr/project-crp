// Conference-wide constants shared by the layout and pages.
// Details as given in the conference brochure (December 2026).

const title = "National Conference on Resilient Practices in Slope Stability";
const subtitle = "Geotechnical, Transportation and Mining Applications";

export const siteConfig = {
  shortName: "CRP SLOPE",
  year: 2027,
  title,
  subtitle,
  fullName: `${title}: ${subtitle}`,
  description:
    "Join researchers, engineers and practitioners from academia and industry to share the latest advances, field experience and sustainable practices for safer, more resilient slopes.",
  dates: "19 – 21 February 2027",
  mode: "Hybrid",
  venue: "NIT Rourkela",
  organizer: {
    department: "Department of Civil Engineering",
    institute: "National Institute of Technology Rourkela",
  },
  partnerSociety: {
    name: "Indian Geotechnical Society",
    chapter: "Rourkela Local Chapter",
  },
  contact: {
    address: [
      "Department of Civil Engineering",
      "NIT Rourkela, Odisha 769008, India",
    ],
    email: "crpslope2027@nitrkl.ac.in",
    // No phone number published yet; it is hidden while null.
    phone: null as string | null,
    website: "crpslope2027nitrkl.in",
  },
  // Postal address of the venue, used in search-engine structured data.
  location: {
    name: "National Institute of Technology Rourkela",
    street: "Department of Civil Engineering, NIT Rourkela",
    city: "Rourkela",
    region: "Odisha",
    postalCode: "769008",
    country: "IN",
    // Approximate centre of the NIT Rourkela campus.
    geo: { latitude: 22.2532, longitude: 84.9011 },
  },
  links: {
    institute: "https://www.nitrkl.ac.in/",
    department: "https://www.nitrkl.ac.in/CE/",
  },
};

// Absolute address of the live site (no trailing slash).
export const siteUrl = `https://${siteConfig.contact.website}`;
