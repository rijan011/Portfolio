/** Turns what an owner pastes (review link, Maps share link or Place ID) into a link for the QR code. */
export type ReviewLink =
  | { kind: "empty" }
  | { kind: "error"; message: string }
  /** direct: opens the review box. maps: opens the business profile, one more tap to review. */
  | { kind: "direct" | "maps"; url: string };

const PLACE_ID = /^[A-Za-z0-9_-]{20,255}$/;

const isGoogleHost = (host: string) => /^((www|search|maps)\.)?google\.(com|com\.np)$/.test(host);

export function parseReviewLink(input: string): ReviewLink {
  const text = input.trim();
  if (!text) return { kind: "empty" };

  if (PLACE_ID.test(text)) {
    return { kind: "direct", url: `https://search.google.com/local/writereview?placeid=${text}` };
  }

  let url: URL;
  try {
    url = new URL(/^https?:\/\//i.test(text) ? text : `https://${text}`);
  } catch {
    return { kind: "error", message: "This doesn't look like a link. Copy the full review link from your Google Business Profile." };
  }

  const host = url.hostname.toLowerCase();
  const path = url.pathname;
  url.protocol = "https:";

  if (host === "g.page") {
    return { kind: /\/review\/?$/.test(path) ? "direct" : "maps", url: url.href };
  }
  if (isGoogleHost(host) && path.startsWith("/local/writereview") && url.searchParams.get("placeid")) {
    return { kind: "direct", url: url.href };
  }
  // The write-a-review link format Google's own Places API returns.
  if (isGoogleHost(host) && path.startsWith("/maps/place//data=")) {
    return { kind: "direct", url: url.href };
  }
  if (host === "maps.app.goo.gl" || host === "share.google" || (isGoogleHost(host) && (path.startsWith("/maps") || host.startsWith("maps.")))) {
    return { kind: "maps", url: url.href };
  }
  return { kind: "error", message: "This is not a Google review or Google Maps link. Check that you copied it from your Google Business Profile." };
}
