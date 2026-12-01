/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    // Every asset in /public is already a compressed WebP. Serving the original
    // bytes keeps the quality identical and skips the on-demand optimizer
    // round-trip, so images start loading immediately on first visit.
    unoptimized: true,
  },
  async headers() {
    const securityHeaders = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-DNS-Prefetch-Control", value: "on" },
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
      },
      {
        key: "Strict-Transport-Security",
        value: "max-age=31536000; includeSubDomains",
      },
    ];

    const dayCache = {
      key: "Cache-Control",
      value: "public, max-age=86400, stale-while-revalidate=604800",
    };

    return [
      { source: "/:path*", headers: securityHeaders },
      {
        source: "/videos/:path*",
        headers: [dayCache],
      },
      // path-to-regexp treats braces literally, so each extension needs its
      // own source. These files are already compressed and safe to reuse.
      ...["webp", "avif", "svg", "png", "ico", "jpg", "jpeg"].map(
        (extension) => ({
          source: `/:path*.${extension}`,
          headers: [dayCache],
        }),
      ),
      {
        // Versioned hero files never change in place, so they can be cached
        // permanently. A new encode gets a new filename. Last rule wins.
        source: "/videos/hero-background-:file.mp4",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};

export default nextConfig;
