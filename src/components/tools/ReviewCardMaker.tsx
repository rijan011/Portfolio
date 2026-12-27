"use client";

import { useEffect, useId, useRef, useState } from "react";
import qrcode from "qrcode-generator";
import { track } from "@/components/analytics/Analytics";
import { parseReviewLink } from "@/lib/reviewLink";
import { Choice, button, buttonQuiet, field, hint, label } from "./fields";

type Lang = "both" | "ne" | "en";
type Theme = "paper" | "night" | "white";

// A6 (105 x 148 mm) at 300 dpi.
const W = 1240;
const H = 1748;

const themes: Record<Theme, { bg: string; ink: string; soft: string; accent: string }> = {
  paper: { bg: "#f6f1e7", ink: "#141507", soft: "#55564a", accent: "#96482a" },
  night: { bg: "#111204", ink: "#fff3cd", soft: "#cfc6a6", accent: "#fff3cd" },
  white: { bg: "#ffffff", ink: "#000000", soft: "#444444", accent: "#000000" },
};

// Neutral wording on purpose: Google's rules don't allow asking only for good reviews.
const copy = {
  en: { title: "Tell us how we did", scan: "Scan to review us on Google" },
  ne: { title: "हाम्रो सेवा कस्तो लाग्यो?", scan: "स्क्यान गरेर Google मा रिभ्यु लेख्नुहोस्" },
};

/** Largest font size (down to `min`) at which the text fits in `maxLines`, plus the wrapped lines. */
function fit(ctx: CanvasRenderingContext2D, text: string, family: string, size: number, min: number, maxWidth: number, maxLines: number) {
  for (let s = size; ; s -= 4) {
    ctx.font = `${s}px ${family}`;
    const lines: string[] = [];
    let line = "";
    for (const word of text.split(/\s+/)) {
      const next = line ? `${line} ${word}` : word;
      if (line && ctx.measureText(next).width > maxWidth) {
        lines.push(line);
        line = word;
      } else line = next;
    }
    lines.push(line);
    const fits = lines.length <= maxLines && lines.every((l) => ctx.measureText(l).width <= maxWidth);
    if (fits || s <= min) return { lines: lines.slice(0, maxLines), size: s };
  }
}

function draw(canvas: HTMLCanvasElement, opts: { url: string | null; name: string; lang: Lang; theme: Theme }) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const t = themes[opts.theme];
  const css = getComputedStyle(document.documentElement);
  const serif = `${css.getPropertyValue("--font-marcellus") || "Georgia"}, "Noto Serif Devanagari", serif`;
  const sans = `${css.getPropertyValue("--font-grotesk") || "system-ui"}, "Noto Sans Devanagari", "Kohinoor Devanagari", "Nirmala UI", sans-serif`;

  ctx.fillStyle = t.bg;
  ctx.fillRect(0, 0, W, H);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const text = (value: string, y: number, family: string, size: number, color: string, maxLines = 1) => {
    const f = fit(ctx, value, family, size, 32, W - 200, maxLines);
    ctx.fillStyle = color;
    const gap = f.size * 1.15;
    f.lines.forEach((l, i) => ctx.fillText(l, W / 2, y + (i - (f.lines.length - 1) / 2) * gap, W - 160));
  };

  text(opts.name.trim() || "Your business name", 205, serif, 104, t.ink, 2);
  ctx.fillStyle = t.accent;
  ctx.fillRect(W / 2 - 50, 335, 100, 4);

  if (opts.lang === "both") {
    text(copy.ne.title, 425, sans, 68, t.ink);
    text(copy.en.title, 520, sans, 54, t.soft);
  } else {
    text(copy[opts.lang].title, 465, sans, 76, t.ink);
  }

  // The code stays black on white in every colour, so any phone can read it.
  const box = 860;
  const x0 = (W - box) / 2;
  const y0 = 600;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(x0, y0, box, box);
  if (opts.url) {
    const qr = qrcode(0, "M");
    qr.addData(opts.url);
    qr.make();
    const n = qr.getModuleCount();
    const cell = Math.floor(box / (n + 8)); // 4 empty modules on each side
    const start = Math.floor((box - cell * n) / 2);
    ctx.fillStyle = "#000000";
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (qr.isDark(r, c)) ctx.fillRect(x0 + start + c * cell, y0 + start + r * cell, cell, cell);
      }
    }
  } else {
    ctx.font = `44px ${sans}`;
    ctx.fillStyle = "#666666";
    ctx.fillText("Your QR code appears here", W / 2, y0 + box / 2);
  }

  if (opts.lang === "both") {
    text(copy.ne.scan, 1550, sans, 52, t.ink);
    text(copy.en.scan, 1630, sans, 44, t.soft);
  } else {
    text(copy[opts.lang].scan, 1590, sans, 56, t.ink);
  }
}

/** Paste a Google review link, get a print-ready A6 card. Everything runs in the browser. */
export function ReviewCardMaker() {
  const id = useId();
  const canvas = useRef<HTMLCanvasElement>(null);
  const [name, setName] = useState("");
  const [link, setLink] = useState("");
  const [lang, setLang] = useState<Lang>("both");
  const [theme, setTheme] = useState<Theme>("paper");

  const parsed = parseReviewLink(link);
  const url = "url" in parsed ? parsed.url : null;
  const ready = !!url && !!name.trim();

  useEffect(() => {
    let live = true;
    const paint = () => {
      if (live && canvas.current) draw(canvas.current, { url, name, lang, theme });
    };
    paint();
    // Draw again once the site fonts are in, or the first card uses a fallback font.
    document.fonts?.ready.then(paint);
    return () => {
      live = false;
    };
  }, [url, name, lang, theme]);

  function download() {
    canvas.current?.toBlob((blob) => {
      if (!blob) return;
      const href = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = href;
      a.download = "google-review-card.png";
      a.click();
      setTimeout(() => URL.revokeObjectURL(href), 1000);
    }, "image/png");
    track("tool_review_card", { action: "download", lang });
  }

  function print() {
    if (!canvas.current) return;
    const frame = document.createElement("iframe");
    frame.setAttribute("aria-hidden", "true");
    frame.style.cssText = "position:fixed;width:0;height:0;border:0";
    const src = canvas.current.toDataURL("image/png");
    frame.onload = () => {
      const w = frame.contentWindow;
      if (!w) return;
      w.addEventListener("afterprint", () => frame.remove());
      w.focus();
      w.print();
    };
    frame.srcdoc = `<!doctype html><title>Google review card</title><style>@page{margin:10mm}body{margin:0}img{width:105mm;display:block}</style><img alt="" src="${src}">`;
    document.body.append(frame);
    track("tool_review_card", { action: "print", lang });
  }

  return (
    <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
      <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label htmlFor={`${id}-name`} className={label}>
            Business name
          </label>
          <input id={`${id}-name`} value={name} onChange={(e) => setName(e.target.value)} maxLength={60} autoComplete="organization" className={field} />
        </div>
        <div>
          <label htmlFor={`${id}-link`} className={label}>
            Google review link
          </label>
          <input
            id={`${id}-link`}
            value={link}
            onChange={(e) => setLink(e.target.value)}
            inputMode="url"
            autoComplete="off"
            spellCheck={false}
            placeholder="https://g.page/r/.../review"
            aria-invalid={parsed.kind === "error"}
            aria-describedby={`${id}-link-help`}
            className={field}
          />
          <p id={`${id}-link-help`} role="status" className={hint}>
            {parsed.kind === "error" && parsed.message}
            {parsed.kind === "empty" && "A Google Maps share link or a Place ID works too."}
            {parsed.kind === "direct" && "Good: this link opens the Google review box."}
            {parsed.kind === "maps" && "This link opens your Google Maps page, so customers need extra taps to review. The review link from your Business Profile is better."}
          </p>
        </div>
        <Choice
          legend="Language on the card"
          name={`${id}-lang`}
          value={lang}
          onChange={setLang}
          options={[
            { v: "both", label: "Nepali and English" },
            { v: "ne", label: "Nepali" },
            { v: "en", label: "English" },
          ]}
        />
        <Choice
          legend="Colour"
          name={`${id}-theme`}
          value={theme}
          onChange={setTheme}
          options={[
            { v: "paper", label: "Cream" },
            { v: "night", label: "Dark" },
            { v: "white", label: "White (saves ink)" },
          ]}
        />
        <div>
          <div className="flex flex-wrap gap-3">
            <button type="button" className={button} disabled={!ready} onClick={download}>
              Download PNG
            </button>
            <button type="button" className={buttonQuiet} disabled={!ready} onClick={print}>
              Print card
            </button>
            {url && (
              <a href={url} target="_blank" rel="noopener nofollow" className={buttonQuiet}>
                Test the link
              </a>
            )}
          </div>
          <p className={hint}>
            {ready ? "Scan the card with your own phone before you print many copies." : "Add your business name and link to download the card."}
          </p>
        </div>
      </form>

      <div>
        <canvas
          ref={canvas}
          width={W}
          height={H}
          role="img"
          aria-label={url ? `Review card for ${name.trim() || "your business"} with a QR code` : "Preview of the review card, without a QR code yet"}
          className="mx-auto block h-auto w-full max-w-sm rounded-lg border border-line"
        />
        <p className="mt-4 text-center text-sm text-fg-faint">A6 size, 105 × 148 mm</p>
      </div>
    </div>
  );
}
