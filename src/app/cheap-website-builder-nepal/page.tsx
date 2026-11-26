import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLanding } from "@/content/landings";
import { buildMetadata } from "@/lib/seo";
import { LandingTemplate } from "@/components/LandingTemplate";

const PATH = "/cheap-website-builder-nepal";

export function generateMetadata(): Metadata {
  const page = getLanding(PATH)!;
  return buildMetadata({ title: page.metaTitle, description: page.metaDescription, path: PATH, absolute: true });
}

export default function Page() {
  const page = getLanding(PATH);
  if (!page) notFound();
  return <LandingTemplate page={page} crumbs={[{ name: page.navLabel, path: PATH }]} />;
}
