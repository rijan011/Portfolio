import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLanding, landingsIn } from "@/content/landings";
import { buildMetadata } from "@/lib/seo";
import { LandingTemplate } from "@/components/LandingTemplate";

type Props = { params: Promise<{ city: string }> };

export function generateStaticParams() {
  return landingsIn("locations").map((l) => ({ city: l.path.split("/").pop()! }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city } = await params;
  const page = getLanding(`/web-developer/${city}`);
  if (!page) return {};
  return buildMetadata({ title: page.metaTitle, description: page.metaDescription, path: page.path, absolute: true });
}

export default async function Page({ params }: Props) {
  const { city } = await params;
  const page = getLanding(`/web-developer/${city}`);
  if (!page) notFound();
  return <LandingTemplate page={page} crumbs={[{ name: "Web developer in Nepal", path: "/web-developer" }, { name: page.navLabel, path: page.path }]} />;
}
