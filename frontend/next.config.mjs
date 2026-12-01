/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Every asset in /public is already a compressed WebP. Serving the original
    // bytes keeps the quality identical and skips the on-demand optimizer
    // round-trip, so images start loading immediately on first visit.
    unoptimized: true,
  },
  async headers() {
    return [
      {
        // Keep WebPs fresh in the browser cache for a day (no repeat network
        // round-trip), then refresh in the background when a file is replaced.
        source: "/:path*.webp",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
