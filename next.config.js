/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  compress: true,
  images: {
    // Serve modern formats — smaller than JP/PNG, better LCP.
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // Old static-site URLs (still indexed by Google) → new pages, permanently.
    const OLD_PAGES = {
      "/index.html":         "/",
      "/project.html":       "/projects",
      "/manufacturing.html": "/services/manufacturing",
      "/repairment.html":    "/services/repair",
      "/welding.html":       "/services/welding",
      "/painting.html":      "/services/painting",
      "/electricity.html":   "/services/electrical",
      "/plumbing.html":      "/services/plumbing",
      "/product.html":       "/services/design",
      "/process.html":       "/services",
      "/contact.html":       "/contact",
      "/team.html":          "/about",
      "/who we are.html":    "/about",
      "/who%20we%20are.html":"/about",
      "/sec.html":           "/",
    };
    return Object.entries(OLD_PAGES).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
  async headers() {
    // Real-world "Best Practices" / Trust & Safety hardening.
    // (These are only meaningful when served over HTTPS in production.)
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        // Long-cache static assets (video/images) for repeat visits.
        source: "/video-imvunwa/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
