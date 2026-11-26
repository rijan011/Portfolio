import { renderOg, ogSize } from "@/lib/og";
import { site } from "@/content/site";

export const alt = `${site.name}, ${site.headline}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ title: "I build websites that rank.", kicker: site.headline });
}
