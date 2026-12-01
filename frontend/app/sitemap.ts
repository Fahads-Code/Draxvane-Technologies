import type { MetadataRoute } from "next";
import { services } from "../lib/services";
import { siteUrl } from "./seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const staticPaths = ["", "/work", "/services", "/approach", "/about", "/contact", "/book"];

  return [
    ...staticPaths.map((path) => ({
      url: new URL(path || "/", siteUrl).toString(),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: path ? 0.7 : 1,
    })),
    ...services.map((service) => ({
      url: new URL(`/services/${service.slug}`, siteUrl).toString(),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
