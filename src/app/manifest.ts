import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { siteTitle } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: `${siteTitle} — ${siteConfig.title}`,
    short_name: siteTitle,
    description: siteConfig.fullName,
    lang: "en-IN",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#641c2b",
    categories: ["education", "events"],
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
