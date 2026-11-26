import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { marked } from "marked";
import { getPost, getPostBody, posts } from "@/content/posts";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";
import { JsonLd, articleSchema, faqSchema } from "@/lib/jsonld";
import { PageTransition } from "@/components/layout/PageTransition";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CtaBlock } from "@/components/ui/CtaBlock";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  return buildMetadata({
    title: p.metaTitle,
    description: p.description,
    path: `/blog/${p.slug}`,
    absolute: true,
    type: "article",
    publishedTime: p.published,
    modifiedTime: p.updated ?? p.published,
  });
}

/**
 * Pull the FAQ out of a post's Markdown: every "### question" under a
 * "## Frequently asked questions" (or Nepali "## धेरै सोधिने प्रश्न") heading,
 * with the paragraph(s) below it as the answer. Links are reduced to their text.
 */
function postFaqs(md: string) {
  const start = md.search(/^## (Frequently asked questions|धेरै सोधिने प्रश्न)/m);
  if (start < 0) return [];
  const section = md.slice(start).split(/^## /m)[1] ?? "";
  return section
    .split(/^### /m)
    .slice(1)
    .map((block) => {
      const [q, ...rest] = block.split("\n");
      const a = rest.join(" ").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "").replace(/\s+/g, " ").trim();
      return { q: q.trim(), a };
    })
    .filter((f) => f.q && f.a);
}

const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default async function PostPage({ params }: Props) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  // Trusted, first-party Markdown from the repo.
  const md = getPostBody(p.slug);
  const html = await marked.parse(md, { gfm: true });
  const faqs = postFaqs(md);
  const path = `/blog/${p.slug}`;

  return (
    <PageTransition>
      <JsonLd data={articleSchema({ title: p.title, description: p.description, path, published: p.published, modified: p.updated, lang: p.lang })} />
      {faqs.length > 0 && <JsonLd data={faqSchema(faqs)} />}
      <article lang={p.lang === "ne" ? "ne" : undefined}>
        <header className="px-4 pt-36 pb-12 sm:px-8 sm:pt-44">
          <div className="mx-auto max-w-3xl">
            <Breadcrumbs
              items={[
                { name: "Blog", path: "/blog" },
                { name: p.title, path },
              ]}
            />
            <h1 className="mt-8 text-[clamp(2.25rem,4.6vw,3.75rem)] leading-[1.02] font-light tracking-[-0.03em] text-balance">{p.title}</h1>
            <p className="mt-6 text-sm text-fg-faint">
              By{" "}
              <Link href="/about-rijan-bhattarai" rel="author" className="text-fg-dim underline decoration-line underline-offset-4 hover:text-fg">
                {site.name}
              </Link>{" "}
              · <time dateTime={p.updated ?? p.published}>{fmt(p.updated ?? p.published)}</time> · {p.readingMinutes} min read
            </p>
          </div>
        </header>
        <div className="px-4 sm:px-8">
          <div className="prose mx-auto max-w-3xl" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </article>
      <CtaBlock related={p.related} />
    </PageTransition>
  );
}
