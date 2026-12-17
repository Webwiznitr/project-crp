// Search-engine and social-sharing helpers: page metadata (title, description,
// canonical URL, Open Graph, Twitter/X card) and schema.org structured data.
// Everything is built from src/config/site.ts and src/data so it stays in sync
// with what the pages show.
import type { Metadata } from "next";

import { siteConfig, siteUrl } from "@/config/site";
import { importantDates } from "@/data/dates";
import { conferenceThemes } from "@/data/themes";
import { heroSlides } from "@/data/hero";
import { feeCategories } from "@/data/registration";

export const siteTitle = `${siteConfig.shortName} ${siteConfig.year}`;
export const defaultTitle = `${siteTitle} | ${siteConfig.title}`;
export const locale = "en_IN";

// Bump when page content changes noticeably; used as the sitemap's lastModified.
export const contentUpdated = "2026-12-17";

// Social share card (1200 × 630), served from public/.
export const ogImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: `${siteTitle} — ${siteConfig.title}, ${siteConfig.dates}, ${siteConfig.venue}`,
  type: "image/png",
};

// ---- Key dates (taken from src/data/dates.ts) ---------------------------------

const findDate = (pattern: RegExp) =>
  importantDates.find((d) => pattern.test(d.title));

export const keyDates = {
  abstractOpens: findDate(/opening of extended abstract/i),
  abstractDeadline: findDate(/deadline for extended abstract/i),
  acceptance: findDate(/acceptance/i),
  registrationOpens: findDate(/opening of registration/i),
  registrationCloses: findDate(/last date of registration/i),
  conference: importantDates.find((d) => d.kind === "event"),
};

// ---- Keywords (brochure: title, organisers and the five themes) ---------------

export const keywords: string[] = [
  "CRP SLOPE 2027",
  "CRP SLOPE",
  siteConfig.title,
  "slope stability conference 2027",
  "geotechnical engineering conference India",
  "national conference slope stability",
  "NIT Rourkela conference 2027",
  "civil engineering conference NIT Rourkela",
  "mining engineering conference",
  "Indian Geotechnical Society Rourkela Chapter",
  "IGS Rourkela",
  "call for papers geotechnical 2027",
  "extended abstract submission",
  "hybrid conference India",
  ...conferenceThemes.map((t) => t.title),
  "tailing dams",
  "road embankments",
  "overburden dumps",
  "open-pit mine slopes",
  "landslides and rockfall",
  "numerical modelling FEM DEM",
  "geotechnical monitoring and early warning",
  "AI in geotechnical engineering",
  "geosynthetics and ground improvement",
];

// ---- Page metadata --------------------------------------------------------------

/**
 * Metadata for one page. Pages must set openGraph/twitter in full because
 * Next.js replaces (not merges) these objects from the root layout.
 * Leave `title` out for the home page to use the full default title.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title?: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = title ? `${title} | ${siteTitle}` : defaultTitle;
  return {
    title: title ?? { absolute: defaultTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: siteTitle,
      locale,
      url: path,
      title: fullTitle,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [{ url: ogImage.url, alt: ogImage.alt }],
    },
  };
}

// ---- Structured data (schema.org JSON-LD) ---------------------------------------

const abs = (path: string) => new URL(path, siteUrl).toString();

const { location } = siteConfig;

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: location.street,
  addressLocality: location.city,
  addressRegion: location.region,
  postalCode: location.postalCode,
  addressCountry: location.country,
};

const instituteId = `${siteUrl}/#organizer`;
const partnerId = `${siteUrl}/#partner`;

const organizerJsonLd = {
  "@type": "CollegeOrUniversity",
  "@id": instituteId,
  name: siteConfig.organizer.institute,
  alternateName: "NIT Rourkela",
  url: siteConfig.links.institute,
  address: postalAddress,
  department: {
    "@type": "Organization",
    name: `${siteConfig.organizer.department}, NIT Rourkela`,
    url: siteConfig.links.department,
  },
};

const partnerJsonLd = {
  "@type": "Organization",
  "@id": partnerId,
  name: `${siteConfig.partnerSociety.name}, ${siteConfig.partnerSociety.chapter}`,
  alternateName: "IGS Rourkela Chapter",
};

// Site-wide: the website itself and who runs it (rendered in the root layout).
export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: siteTitle,
      alternateName: siteConfig.fullName,
      description: siteConfig.description,
      inLanguage: "en-IN",
      publisher: { "@id": instituteId },
    },
    {
      ...organizerJsonLd,
      email: siteConfig.contact.email,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "conference enquiries",
        email: siteConfig.contact.email,
        areaServed: "IN",
        availableLanguage: ["English"],
      },
    },
    partnerJsonLd,
  ],
};

const toPrice = (amount: string) => amount.replace(/[^\d.]/g, "");

// The conference itself (rendered on the home page).
export function eventJsonLd() {
  const { conference, registrationOpens, registrationCloses } = keyDates;
  const offers = feeCategories.flatMap((category) =>
    (
      [
        ["IGS member", category.igsMember],
        ["non-IGS member", category.nonMember],
      ] as const
    ).flatMap(([membership, fees]) =>
      (["offline", "online"] as const).map((mode) => ({
        "@type": "Offer",
        name: `${category.title} (${membership}) — ${mode} participation`,
        category: category.title,
        price: toPrice(fees[mode]),
        priceCurrency: "INR",
        url: abs("/register"),
        availability: "https://schema.org/InStock",
        ...(registrationOpens && { validFrom: registrationOpens.date }),
        ...(registrationCloses && { validThrough: registrationCloses.date }),
      }))
    )
  );

  return {
    "@context": "https://schema.org",
    "@type": "EducationEvent",
    "@id": `${siteUrl}/#event`,
    name: `${siteConfig.fullName} (${siteTitle})`,
    alternateName: siteTitle,
    description: `${siteConfig.description} Themes: ${conferenceThemes
      .map((t) => t.title)
      .join("; ")}.`,
    url: siteUrl,
    inLanguage: "en-IN",
    ...(conference && {
      startDate: conference.date,
      endDate: conference.endDate ?? conference.date,
    }),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/MixedEventAttendanceMode",
    location: [
      {
        "@type": "Place",
        name: `${siteConfig.organizer.department}, ${location.name}`,
        address: postalAddress,
        geo: { "@type": "GeoCoordinates", ...location.geo },
      },
      { "@type": "VirtualLocation", url: siteUrl },
    ],
    image: [abs(ogImage.url), ...heroSlides.map((s) => abs(s.src))],
    organizer: [organizerJsonLd, partnerJsonLd],
    audience: {
      "@type": "Audience",
      audienceType:
        "Faculty, researchers, students and industry and government professionals in civil engineering, mining engineering and related disciplines",
    },
    about: conferenceThemes.map((t) => ({ "@type": "Thing", name: t.title })),
    keywords: keywords.join(", "),
    offers,
  };
}

// Home › Page breadcrumb for inner pages.
export function breadcrumbJsonLd(name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name, item: abs(path) },
    ],
  };
}
