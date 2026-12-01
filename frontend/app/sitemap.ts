import type { MetadataRoute } from "next";
import { services } from "../lib/services";
import { siteUrl } from "./seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const imageUrl = (path: string) => new URL(path, siteUrl).toString();

  const staticPages: { path: string; priority: number; image?: string }[] = [
    { path: "/", priority: 1, image: "/videos/hero-background-poster.webp" },
    { path: "/work", priority: 0.8, image: "/images/work-hero.webp" },
    { path: "/services", priority: 0.8, image: "/images/services/websites-ecommerce.webp" },
    { path: "/approach", priority: 0.7 },
    { path: "/about", priority: 0.7, image: "/images/about/team-at-work.webp" },
    { path: "/contact", priority: 0.7, image: "/images/contact/studio.webp" },
    { path: "/book", priority: 0.6 },
  ];

  return [
    ...staticPages.map(({ path, priority, image }) => ({
      url: new URL(path, siteUrl).toString(),
      lastModified,
      changeFrequency: "monthly" as const,
      priority,
      ...(image ? { images: [imageUrl(image)] } : {}),
    })),
    ...services.map((service) => ({
      url: new URL(`/services/${service.slug}`, siteUrl).toString(),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: [imageUrl(service.heroImage)],
    })),
  ];
}
