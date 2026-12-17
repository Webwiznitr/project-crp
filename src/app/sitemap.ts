import type { MetadataRoute } from "next";

import { siteUrl } from "@/config/site";
import { contentUpdated } from "@/lib/seo";

type Entry = {
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
};

// Every public page. Pages authors act on (submission, dates, registration)
// rank just below the home page.
const pages: Entry[] = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/submission", priority: 0.9, changeFrequency: "weekly" },
  { path: "/dates", priority: 0.9, changeFrequency: "weekly" },
  { path: "/register", priority: 0.9, changeFrequency: "weekly" },
  { path: "/speakers", priority: 0.8, changeFrequency: "weekly" },
  { path: "/committee", priority: 0.7, changeFrequency: "monthly" },
  { path: "/publications", priority: 0.7, changeFrequency: "monthly" },
  { path: "/venue", priority: 0.7, changeFrequency: "monthly" },
  { path: "/accommodation", priority: 0.6, changeFrequency: "monthly" },
  { path: "/sponsorship", priority: 0.6, changeFrequency: "monthly" },
  { path: "/schedule", priority: 0.6, changeFrequency: "weekly" },
  { path: "/contact", priority: 0.5, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ path, priority, changeFrequency }) => ({
    url: `${siteUrl}${path}`,
    lastModified: contentUpdated,
    changeFrequency,
    priority,
  }));
}
