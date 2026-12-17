import {
  Building2,
  CarTaxiFront,
  Factory,
  Landmark,
  MountainSnow,
  Plane,
  Sun,
  TrainFront,
  Trees,
  Trophy,
  Waves,
} from "lucide-react";

import { siteConfig } from "@/config/site";
import type { ImageSlide } from "@/types/media";
import type {
  Attraction,
  CommuteOption,
  TravelRoute,
  VenueInfo,
} from "@/types/venue";

const { organizer, contact } = siteConfig;

export const venueIntro =
  "The conference will be held at the National Institute of Technology Rourkela, a green, residential campus in the steel city of Rourkela, Odisha — well connected by rail, road and air.";

export const venueInfo: VenueInfo = {
  name: organizer.department,
  institute: organizer.institute,
  address: [...contact.address],
  mapQuery: "Department of Civil Engineering, NIT Rourkela, Odisha",
  description:
    "Technical sessions will run in the department's seminar halls, with the inaugural and plenary sessions in the institute auditorium.",
};

// Google Maps links for the venue (used by the venue page and the footer).
const mapQuery = encodeURIComponent(venueInfo.mapQuery);
export const venueMapUrls = {
  embed: `https://www.google.com/maps?q=${mapQuery}&z=16&output=embed`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`,
  open: `https://www.google.com/maps/search/?api=1&query=${mapQuery}`,
};

// Photos for the venue gallery (campus and around Rourkela).
// Add compressed photos (.webp, < 500 KB) to public/images/venue/ and list them here.
// While empty, blank placeholder panels are shown.
// Current photos: Wikimedia Commons, used under their licences (see venueGalleryCredit):
//   main-building, main-gate, campus-road — Sri Sankalpa Mishra, CC BY-SA 4.0
//   chemical-engineering-dept, biotech-dept, lecture-gallery, central-lawns — Utkarshsingh.1992, CC BY-SA 3.0
//   campus-monument — Deepak das, CC BY 3.0
export const venueGallery: ImageSlide[] = [
  {
    src: "/images/venue/main-building.webp",
    alt: "Main building of NIT Rourkela",
  },
  {
    src: "/images/venue/main-gate.webp",
    alt: "Main gate of NIT Rourkela",
  },
  {
    src: "/images/venue/central-lawns.webp",
    alt: "Landscaped lawns and roundabout on the NIT Rourkela campus",
  },
  {
    src: "/images/venue/campus-road.webp",
    alt: "Tree-lined road inside the NIT Rourkela campus",
  },
  {
    src: "/images/venue/chemical-engineering-dept.webp",
    alt: "Garden in front of the Department of Chemical Engineering, NIT Rourkela",
  },
  {
    src: "/images/venue/biotech-dept.webp",
    alt: "Department of Biotechnology and Medical Engineering, NIT Rourkela, at night",
  },
  {
    src: "/images/venue/lecture-gallery.webp",
    alt: "Lit walkway by the lecture gallery at NIT Rourkela",
  },
  {
    src: "/images/venue/campus-monument.webp",
    alt: "Monument on the NIT Rourkela campus",
  },
];

// Shown under the gallery: credit for the photographers, as the licences require.
export const venueGalleryCredit = {
  text: "Photos: Sri Sankalpa Mishra (CC BY-SA 4.0), Utkarshsingh.1992 (CC BY-SA 3.0), Deepak das (CC BY 3.0), via Wikimedia Commons",
  href: "https://commons.wikimedia.org/wiki/Category:National_Institute_of_Technology,_Rourkela",
};

// TODO: distances and times are approximate — verify before going live.
export const travelRoutes: TravelRoute[] = [
  {
    mode: "By Rail",
    title: "Rourkela Junction",
    code: "ROU",
    icon: TrainFront,
    description:
      "On the Howrah–Mumbai main line with direct trains from most major cities. Cabs and auto-rickshaws are available at the station exit round the clock.",
    distanceKm: 7,
    travelTime: "≈ 20 min by cab",
  },
  {
    mode: "By Air",
    title: "Rourkela Airport",
    code: "RRK",
    icon: Plane,
    description:
      "Regional flights connect Rourkela with Bhubaneswar and Kolkata. Check current schedules before booking.",
    distanceKm: 12,
    travelTime: "≈ 30 min by cab",
  },
  {
    mode: "By Air",
    title: "Jharsuguda Airport",
    code: "JRG",
    icon: Plane,
    description:
      "Veer Surendra Sai Airport has regular flights to major Indian cities, with good highway connectivity to Rourkela by cab or bus.",
    distanceKm: 130,
    travelTime: "≈ 2.5 h by road",
  },
  {
    mode: "By Air",
    title: "Ranchi Airport",
    code: "IXR",
    icon: Plane,
    description:
      "Birsa Munda Airport offers wide domestic connectivity. Continue to Rourkela by train or by cab via NH-143.",
    distanceKm: 170,
    travelTime: "≈ 4 h by road",
  },
];

// TODO: draft list — review with the organising committee.
export const attractions: Attraction[] = [
  // The order sets the bento layout: large, wide, small, small, wide, wide.
  {
    name: "Birsa Munda Hockey Stadium",
    category: "Sports",
    icon: Trophy,
    figure: "stadium",
    description:
      "One of the largest hockey stadiums in the world, built for the 2023 Men's Hockey World Cup.",
  },
  {
    name: "Hanuman Vatika",
    category: "Spiritual",
    icon: Landmark,
    figure: "statue",
    description:
      "A landscaped temple garden known for its towering 75-ft statue of Lord Hanuman.",
  },
  {
    name: "Vedvyas Temple",
    category: "Heritage",
    icon: Landmark,
    figure: "temple",
    description:
      "An ancient shrine at the confluence where the Koel and Sankh rivers form the Brahmani.",
  },
  {
    name: "Rourkela Steel Plant",
    category: "Industry",
    icon: Factory,
    figure: "plant",
    description:
      "SAIL's integrated steel plant, the industrial heart around which the city grew.",
  },
  {
    name: "Mandira Dam",
    category: "Nature",
    icon: Waves,
    figure: "dam",
    description:
      "A wide reservoir on the Sankh river, popular for picnics and sunset views.",
  },
  {
    name: "Pitamahal Dam",
    category: "Nature",
    icon: Trees,
    figure: "hills",
    description:
      "A quiet reservoir ringed by forested hills — an easy half-day outing from the city.",
  },
];

export const commuteOptions: CommuteOption[] = [
  {
    title: "Cabs & autos",
    icon: CarTaxiFront,
    description:
      "Prepaid taxis, app-based cabs and auto-rickshaws run from the station and city to the Sector-1 campus.",
  },
  {
    title: "Accommodation",
    icon: Building2,
    description:
      "Details of accommodation for delegates will be shared after registration.",
  },
  {
    title: "Weather",
    icon: Sun,
    description:
      "February in Rourkela is pleasant: roughly 14–30 °C, cool mornings and dry, sunny days.",
  },
  {
    title: "Day trips",
    icon: MountainSnow,
    description:
      "Khandadhar Falls and the forested hills of Sundargarh are within a few hours' drive.",
  },
];
