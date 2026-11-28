import { NextResponse, type NextRequest } from "next/server";
import { services } from "@/content/services";
import { projects } from "@/content/projects";
import { landings } from "@/content/landings";
import { posts } from "@/content/posts";

// Old off-topic pages from the previous site: 410 Gone drops them from the index
// faster than a 404 and keeps the site's topical focus on SEO and development.
// Old personal PDFs (a trek guide and stories), unrelated to web work.
const GONE = new Set(["/amazon.html", "/black.html", "/god.pdf", "/mount.pdf", "/room.pdf"]);

// Valid slugs for dynamic sections. Unknown slugs get a real 404 status
// (otherwise streaming renders the not-found page with a 200, a "soft 404").
const valid = new Set<string>([
  ...services.map((s) => `/services/${s.slug}`),
  ...projects.map((p) => `/work/${p.slug}`),
  ...posts.map((p) => `/blog/${p.slug}`),
  ...landings.map((l) => l.path),
]);

export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname.replace(/\/$/, "");
  if (GONE.has(path)) {
    return new NextResponse("This page has been permanently removed.", {
      status: 410,
      headers: { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex" },
    });
  }
  if (!valid.has(path)) {
    return NextResponse.rewrite(new URL("/_not-found", request.url), { status: 404 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/amazon.html", "/black.html", "/god.pdf", "/mount.pdf", "/room.pdf", "/services/:slug", "/work/:slug", "/blog/:slug", "/industries/:slug", "/hire/:slug", "/web-developer/:city"],
};
