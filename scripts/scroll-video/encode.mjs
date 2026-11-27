// Re-encodes the hero clip for scroll scrubbing (play forward / reverse with the scroll).
//
// Scrubbing needs frequent key frames: the browser can then show any frame almost at once,
// instead of decoding from a key frame seconds back (which stutters, worst in reverse).
// Every 3rd frame is a key frame: at most 2 extra frames to decode, at a third of the size
// of all-key-frame video.
// The clip is trimmed to the part that moves (hand lifts the glass dome off the plant)
// plus a short still ending, where "It's Time To Grow" lands.
//
//   node scripts/scroll-video/encode.mjs            (from the repo root; needs Google Chrome)
//
// In:  media-originals/grow-plant-4k.mp4 (3840x2160, 30 fps, not in git)
// Out: public/videos/hero/grow-{3840,1920,1280}.mp4 and the poster public/images/hero/grow-first-frame.jpg
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const ROOT = path.resolve(import.meta.dirname, "../..");
const require = createRequire(path.join(ROOT, "scripts/work-previews/package.json"));
const { chromium } = require("playwright-core");

const SOURCE = "media-originals/grow-plant-4k.mp4";
/** Seconds of the source kept: hand enters ~0.6s, dome is gone ~5.2s, then a still tail. */
const TRIM = { start: 0.3, end: 6.0 };
const VARIANTS = [
  // Large and Retina screens (e.g. a 1710px-wide MacBook is 3420 device pixels): full 4K,
  // so the clip is never stretched. Poster is this file's first frame (next/image resizes it).
  { name: "grow-3840", width: 3840, height: 2160, bitrate: 14_000_000, keyEvery: 0.1, poster: "public/images/hero/grow-first-frame.jpg" },
  // Normal laptop and desktop screens (up to ~2000 device pixels wide).
  { name: "grow-1920", width: 1920, height: 1080, bitrate: 6_500_000, keyEvery: 0.1 },
  // Phone hero: a full-width 16:10 box, ~1170 device pixels wide on a 3x phone.
  { name: "grow-1280", width: 1280, height: 720, bitrate: 3_200_000, keyEvery: 0.1 },
];

const server = http
  .createServer((req, res) => {
    if (req.method === "POST") {
      // The page uploads finished files here (passing MBs back through page.evaluate crashes Chrome).
      const f = path.join(ROOT, new URL(req.url, "http://x").searchParams.get("f"));
      if (!f.startsWith(path.join(ROOT, "public") + path.sep)) return res.writeHead(403).end();
      const chunks = [];
      req.on("data", (c) => chunks.push(c));
      req.on("end", () => {
        fs.writeFileSync(f, Buffer.concat(chunks));
        res.writeHead(204).end();
      });
      return;
    }
    const f = path.join(ROOT, decodeURIComponent(req.url.split("?")[0]));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return res.writeHead(404).end();
    const type = /\.m?js$/.test(f) ? "text/javascript" : f.endsWith(".html") ? "text/html" : "application/octet-stream";
    res.writeHead(200, { "content-type": type }).end(fs.readFileSync(f));
  })
  .listen(0);
const base = `http://localhost:${server.address().port}`;
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
page.on("crash", () => console.error("encoder page crashed"));
// page.html maps "mediabunny" to the copy installed for work-previews.
await page.goto(`${base}/scripts/scroll-video/page.html`, { waitUntil: "load" });

for (const v of VARIANTS) {
  const out = await page.evaluate(
    async ([src, v, trim, videoPath, posterPath]) => {
      const mb = await import("mediabunny");
      const input = new mb.Input({ source: new mb.UrlSource(src, { maxCacheSize: Infinity }), formats: mb.ALL_FORMATS });
      const output = new mb.Output({ format: new mb.Mp4OutputFormat({ fastStart: "in-memory" }), target: new mb.BufferTarget() });
      const conv = await mb.Conversion.init({
        input,
        output,
        trim,
        audio: { discard: true },
        video: {
          width: v.width,
          height: v.height,
          fit: "cover",
          codec: "avc",
          bitrate: v.bitrate,
          keyFrameInterval: v.keyEvery,
          forceTranscode: true,
        },
      });
      if (!conv.isValid) throw new Error(JSON.stringify(conv.discardedTracks));
      await conv.execute();
      const bytes = new Uint8Array(output.target.buffer);

      // Poster = the encoded file's first frame, so the hand-over to the video is invisible.
      const enc = new mb.Input({ source: new mb.BufferSource(bytes), formats: mb.ALL_FORMATS });
      const track = await enc.getPrimaryVideoTrack();
      const stats = await track.computePacketStats();
      let keys = 0;
      for await (const p of new mb.EncodedPacketSink(track).packets()) if (p.type === "key") keys++;
      const first = await new mb.CanvasSink(track).getCanvas(0);
      const c = first.canvas;
      const blob = await (c.convertToBlob ? c.convertToBlob({ type: "image/jpeg", quality: 0.9 }) : new Promise((r) => c.toBlob(r, "image/jpeg", 0.9)));
      const save = (f, body) => fetch(`/__out?f=${encodeURIComponent(f)}`, { method: "POST", body });
      await save(videoPath, bytes);
      if (posterPath) await save(posterPath, blob);
      return { frames: stats.packetCount, keys, seconds: await enc.computeDuration(), mb: bytes.length / 1e6, posterKb: blob.size / 1e3 };
    },
    [`/${SOURCE}`, v, TRIM, `public/videos/hero/${v.name}.mp4`, v.poster],
  );
  console.log(`✓ ${v.name}: ${out.seconds.toFixed(2)}s, ${out.frames} frames (${out.keys} key), ${out.mb.toFixed(2)} MB${v.poster ? `, poster ${out.posterKb.toFixed(0)} KB` : ""}`);
}

await browser.close();
server.close();
