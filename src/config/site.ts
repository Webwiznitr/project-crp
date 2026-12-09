// Conference-wide constants shared by the layout and pages.
// TODO: confirm the year (name says 2027, brief said February 2026), the domain,
// and add the real contact email/phone.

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
    email: "info@example.org",
    phone: "+91 00000 00000",
    website: "www.crpslope2026nitrkl.org",
  },
};
