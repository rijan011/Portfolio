import type { Metadata } from "next";
import { site } from "@/content/site";

type Args = {
  title: string;
  description: string;
  path: string;
  /** Use the title as-is (no "| Rijan Bhattarai" suffix). For keyword pages near the 60-char limit. */
  absolute?: boolean;
  type?: "website" | "article" | "profile";
  publishedTime?: string;
  modifiedTime?: string;
};

/** Per-page metadata with canonical, Open Graph and Twitter in one place. */
export function buildMetadata({ title, description, path, absolute, type = "website", publishedTime, modifiedTime }: Args): Metadata {
  const fullTitle = absolute ? title : `${title} | ${site.name}`;
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      siteName: site.name,
      locale: site.locale,
      title: fullTitle,
      description,
      // Blog posts have their own generated image; everything else uses the site card.
      ...(type === "article" ? {} : { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name}, ${site.headline}` }] }),
      ...(type === "article" ? { publishedTime, modifiedTime, authors: [site.url + "/about-rijan-bhattarai"] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(type === "article" ? {} : { images: ["/opengraph-image"] }),
    },
  };
}

export const absoluteUrl = (path = "/") => new URL(path, site.url).toString();
