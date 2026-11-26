import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const ogSize = { width: 1200, height: 630 };

/** Branded 1200×630 share card: dark olive, cream type, terracotta rule. */
export function renderOg({ title, kicker }: { title: string; kicker?: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "radial-gradient(120% 80% at 50% -10%, #3a2a18 0%, #0e1201 60%)",
          color: "#fff0ca",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, color: "rgba(255,240,202,0.7)" }}>
          <div style={{ width: 40, height: 4, background: "#bc6f45" }} />
          {kicker ?? site.headline}
        </div>
        <div style={{ display: "flex", fontSize: title.length > 48 ? 64 : 80, fontWeight: 700, lineHeight: 1.02, letterSpacing: "-0.02em", maxWidth: 1000 }}>
          {title}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "rgba(255,240,202,0.62)" }}>
          <span>{site.name}</span>
          <span>rijanbhattarai.com.np</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
