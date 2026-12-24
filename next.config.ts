import type { NextConfig } from "next";

// Old static pages from the previous rijanbhattarai.com.np → closest new page (301).
// /amazon.html and /black.html return 410 Gone (see src/proxy.ts).
const legacy: Record<string, string> = {
  "/index.html": "/",
  "/react-development.html": "/services/nextjs-development",
  "/backend-development.html": "/full-stack-developer-nepal",
  "/ui-ux-design.html": "/services/web-development",
  "/ultimate-guide.html": "/full-stack-developer-nepal",
  "/project.html": "/seo-expert-nepal",
  "/tips.html": "/seo-expert-nepal",
  "/portfolio-article.html": "/blog",
  "/rijan-authority-profile.html": "/about-rijan-bhattarai",
  "/rijan-ai-data-science-article.html": "/about-rijan-bhattarai",
  "/image-sitemap.xml": "/sitemap.xml",
  // About page moved to a name-based URL (entity SEO, 2026-11-26).
  "/about": "/about-rijan-bhattarai",
  // Earlier placeholder case studies, replaced by the real projects.
  "/work/retail-pos-system": "/work/hotel-pashupati-pos",
  "/work/articles-platform": "/work",
  "/work/business-websites": "/work",
  "/work/trekking-travel-guides": "/work",
  // Quotes Nepal came back under a shorter address (2026-12-25).
  "/work/ektukra-quotes-nepal": "/work/quotes-nepal",
  // Merged: both pages competed for "SEO expert in Nepal" in Search Console (2026-12-25).
  "/hire/seo-expert": "/seo-expert-nepal",
  // College project renamed (2026-12-03).
  "/work/green-peace-lincoln-college": "/work/apple-ball-college",
};

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // 75 for most images; 90 for the full-screen hero poster, which is softer at 75 on large screens.
    qualities: [75, 90],
    // Optimised images stay in browser and CDN caches for a week (default is 4 hours),
    // so repeat visits on slow mobile data don't fetch them again.
    minimumCacheTTL: 604800,
    // YouTube video thumbnails on the About page
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }],
  },
  async headers() {
    // Files in /public default to max-age=0 (revalidated on every visit). Media here is
    // replaced by renaming, so a week of browser caching is safe and saves repeat downloads.
    const media = "public, max-age=604800, stale-while-revalidate=2592000";
    return ["/videos/:path*", "/images/:path*"].map((source) => ({
      source,
      headers: [{ key: "Cache-Control", value: media }],
    }));
  },
  async redirects() {
    return Object.entries(legacy).map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
