import {
  ChartSpline,
  Layers,
  MountainSnow,
  Pickaxe,
  Radar,
  Route,
  Sprout,
  TriangleAlert,
} from "lucide-react";

import type { ConferenceTheme } from "@/types/themes";

// TODO: draft list — get the final themes approved by the organising committee.
export const themesIntro =
  "The themes of the conference focus on resilient and sustainable practices in slope stability, and include, but are not limited to, the following.";

export const conferenceThemes: ConferenceTheme[] = [
  {
    title: "Slope Stability Analysis and Modelling",
    icon: ChartSpline,
    topics: [
      "Limit equilibrium and finite element methods",
      "Probabilistic and reliability-based analysis",
      "Numerical modelling (FEM, DEM, MPM)",
      "Seismic and rainfall-induced slope failures",
    ],
  },
  {
    title: "Landslide Hazard, Risk and Early Warning",
    icon: TriangleAlert,
    topics: [
      "Landslide susceptibility and hazard mapping",
      "Remote sensing, GIS, InSAR and LiDAR",
      "Early warning systems",
      "Risk assessment and disaster management",
    ],
  },
  {
    title: "Slope Stabilisation and Ground Improvement",
    icon: Layers,
    topics: [
      "Retaining structures, soil nailing and anchors",
      "Geosynthetics and reinforced soil slopes",
      "Surface and sub-surface drainage measures",
      "Bio-engineering and vegetative stabilisation",
    ],
  },
  {
    title: "Slopes in Transportation Infrastructure",
    icon: Route,
    topics: [
      "Highway and railway cut slopes and embankments",
      "Hill road design and construction",
      "Embankments on soft and problematic soils",
      "Rockfall protection along transport corridors",
    ],
  },
  {
    title: "Mining and Open-Pit Slope Engineering",
    icon: Pickaxe,
    topics: [
      "Open-pit slope design and optimisation",
      "Overburden dump and waste-pile stability",
      "Tailings dam stability",
      "Blast-induced vibration effects on slopes",
    ],
  },
  {
    title: "Rock Slope Engineering",
    icon: MountainSnow,
    topics: [
      "Rock mass characterisation and classification",
      "Kinematic and structurally controlled failures",
      "Rockfall analysis and mitigation",
      "Weathering and long-term degradation",
    ],
  },
  {
    title: "Monitoring, Instrumentation and Digital Technologies",
    icon: Radar,
    topics: [
      "Inclinometers, piezometers and field instrumentation",
      "Drones, photogrammetry and terrestrial scanning",
      "IoT sensors and real-time monitoring",
      "AI, machine learning and digital twins",
    ],
  },
  {
    title: "Climate Resilience and Sustainable Practices",
    icon: Sprout,
    topics: [
      "Climate change and extreme rainfall impacts",
      "Nature-based and eco-friendly solutions",
      "Case histories and lessons from failures",
      "Codes, guidelines and policy frameworks",
    ],
  },
];
