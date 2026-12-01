import type { Metadata } from "next";

export const siteName = "Draxvane Technologies";

export const defaultTitle = `${siteName} | Your All-in-One Digital Team`;

export const defaultDescription =
  "Draxvane Technologies is a full-service digital agency delivering custom software, websites, mobile apps, game development, graphic design, AI solutions, automation and data operations.";

/* Social scrapers need absolute URLs. Set NEXT_PUBLIC_SITE_URL to the live
   domain in production (Vercel supplies VERCEL_URL automatically). */
const configuredUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "https://draxvane.com");

export const siteUrl = new URL(configuredUrl).origin;

type PageSeo = {
  title?: string;
  description?: string;
  path?: string;
  /** Open Graph type; collection and profile pages can override `website`. */
  ogType?: "website" | "article";
  /** Copy printed on the generated share card. */
  ogTitle?: string;
  ogSubtitle?: string;
  ogKicker?: string;
};

export function createMetadata({
  title = defaultTitle,
  description = defaultDescription,
  path = "/",
  ogType = "website",
  ogTitle = "One Agency.",
  ogSubtitle = "Every digital need.",
  ogKicker = "YOUR ALL-IN-ONE DIGITAL TEAM",
}: PageSeo = {}): Metadata {
  const pageUrl = new URL(path, siteUrl).toString();
  const imageQuery = new URLSearchParams({
    title: ogTitle,
    subtitle: ogSubtitle,
    kicker: ogKicker,
  });
  const imageUrl = new URL(`/api/og?${imageQuery}`, siteUrl).toString();

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    applicationName: siteName,
    category: "Digital agency",
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
    alternates: { canonical: pageUrl },
    /* Google reads the favicon from the home page's <link rel="icon"> tags.
       Declare every variant explicitly so it always picks the Draxvane mark,
       never a default globe or a stale cached icon. */
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any", type: "image/x-icon" },
        { url: "/icon.png", sizes: "512x512", type: "image/png" },
      ],
      shortcut: "/favicon.ico",
      apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    },
    openGraph: {
      type: ogType,
      locale: "en_US",
      siteName,
      url: pageUrl,
      title,
      description,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          type: "image/png",
          alt: `${ogTitle} ${ogSubtitle} — ${siteName}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}
