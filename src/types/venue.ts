import type { LucideIcon } from "lucide-react";

export interface VenueInfo {
  name: string;
  institute: string;
  address: string[];
  // Google Maps search text used for the embed, directions and "open" links.
  mapQuery: string;
  description: string;
}

// One way of getting to the campus (rail station, airport, ...).
export interface TravelRoute {
  mode: string;
  title: string;
  // Station or airport code, e.g. "ROU".
  code: string;
  icon: LucideIcon;
  description: string;
  // Approximate road distance from campus, used for the distance bar.
  distanceKm: number;
  travelTime: string;
}

export interface Attraction {
  name: string;
  category: string;
  icon: LucideIcon;
  description: string;
}

export interface CommuteOption {
  title: string;
  icon: LucideIcon;
  description: string;
}
