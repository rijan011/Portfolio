import { renderOg, ogSize } from "@/lib/og";
import { getPost, posts } from "@/content/posts";

export const alt = "Article by Rijan Bhattarai";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug);
  // The OG renderer's default font has no Devanagari, so Nepali posts get a romanised title.
  const title = !p ? "Blog" : p.lang === "ne" ? "SEO ke ho? SEO explained in Nepali" : p.title;
  return renderOg({ title, kicker: "Guide" });
}
