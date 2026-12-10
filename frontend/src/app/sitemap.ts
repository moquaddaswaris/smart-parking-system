import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://visionpark.sntrgipt.com/",
      lastModified: new Date("2026-12-10"),
      changeFrequency: "always",
      priority: 1.0,
    },
  ];
}
