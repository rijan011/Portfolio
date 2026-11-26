import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLanding, landingsIn } from "@/content/landings";
import { buildMetadata } from "@/lib/seo";
import { LandingTemplate } from "@/components/LandingTemplate";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return landingsIn("industries").map((l) => ({ slug: l.path.split("/").pop()! }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getLanding(`/industries/${slug}`);
  if (!page) return {};
  return buildMetadata({ title: page.metaTitle, description: page.metaDescription, path: page.path, absolute: true });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const page = getLanding(`/industries/${slug}`);
  if (!page) notFound();
  return <LandingTemplate page={page} crumbs={[{ name: "Services", path: "/services" }, { name: page.navLabel, path: page.path }]} />;
}
