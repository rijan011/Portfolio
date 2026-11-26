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
};

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // YouTube video thumbnails on the About page
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }],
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
