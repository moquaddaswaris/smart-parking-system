import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: "https://visionpark.sntrgipt.com/sitemap.xml",
    host: "https://visionpark.sntrgipt.com",
  };
}
