import type { MetadataRoute } from "next";

const baseUrl = "https://fitcore.example";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "/", priority: 1 },
    { path: "/about", priority: 0.7 },
    { path: "/services", priority: 0.8 },
    { path: "/membership-plans", priority: 0.9 },
    { path: "/trainers", priority: 0.7 },
    { path: "/contact", priority: 0.6 },
    { path: "/free-trial", priority: 0.9 },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route.priority,
  }));
}
