import type { MetadataRoute } from "next";
import { EPISODES, SITE, TOPICS } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-08");
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE.url, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE.url}/about`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/onair`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE.url}/gallery`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE.url}/contact`, lastModified, changeFrequency: "yearly", priority: 0.7 },
  ];
  const topics: MetadataRoute.Sitemap = Object.keys(TOPICS).map((topic) => ({
    url: `${SITE.url}/onair/topic/${topic}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.7,
  }));
  const episodes: MetadataRoute.Sitemap = EPISODES.map((episode) => ({
    url: `${SITE.url}/onair/${episode.slug}`,
    lastModified: episode.date ? new Date(episode.date) : lastModified,
    changeFrequency: "yearly",
    priority: 0.8,
  }));
  return [...staticRoutes, ...topics, ...episodes];
}
