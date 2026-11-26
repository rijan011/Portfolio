#!/usr/bin/env node
/**
 * Render the intro transition to a video file.
 *
 *   node render.mjs                         # 1920x1080, 60 fps, MP4
 *   node render.mjs --width 1280 --height 720 --fps 30
 *   node render.mjs --format png            # numbered PNG sequence instead
 *   node render.mjs --motion site           # website-style path (slide, then up/down)
 *   node render.mjs --lead-in 0             # start on the dark screen
 *   node render.mjs --preview               # open a visible browser that loops it in real time
 *
 * It serves this folder and the website's /public on localhost, opens index.html in
 * Google Chrome (headless), and steps the timeline frame by frame (t = frame / fps).
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { chromium } from "playwright-core";

const here = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(here, "../..");

const { values: args } = parseArgs({
  options: {
    width: { type: "string", default: "1920" },
    height: { type: "string", default: "1080" },
    fps: { type: "string", default: "60" },
    format: { type: "string", default: "mp4" }, // mp4 | png
    motion: { type: "string" }, // diagonal | site
    "lead-in": { type: "string" },
    out: { type: "string" },
    preview: { type: "boolean", default: false },
  },
});
const width = Number(args.width);
const height = Number(args.height);
const fps = Number(args.fps);
if (!["mp4", "png"].includes(args.format)) throw new Error("--format must be mp4 or png");
if (width % 2 || height % 2) throw new Error("--width and --height must be even numbers (video encoders need it)");

// ---------- tiny static server: this folder at /, the website's public files at /public ----------
const types = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".woff2": "font/woff2", ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp" };
const server = http.createServer((req, res) => {
  const url = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const root = url.startsWith("/public/") ? projectRoot : here;
  const file = path.resolve(root, "." + (url === "/" ? "/index.html" : url));
  if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, { "content-type": types[path.extname(file)] ?? "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const query = new URLSearchParams({ width, height });
if (args.motion) query.set("motion", args.motion);
if (args["lead-in"] !== undefined) query.set("leadIn", args["lead-in"]);
const pageUrl = `http://127.0.0.1:${server.address().port}/index.html?${query}`;

const browser = await chromium.launch({ channel: "chrome", headless: !args.preview });
try {
  if (args.preview) {
    const page = await browser.newPage({ viewport: { width: Math.min(width, 1600), height: Math.min(height, 900) } });
    page.on("pageerror", (e) => console.error(e));
    await page.goto(`${pageUrl}&play`);
    console.log("Preview running. Close the browser window to stop.");
    await new Promise((r) => page.on("close", r));
  } else {
    const page = await browser.newPage({ viewport: { width: 800, height: 450 } });
    page.on("pageerror", (e) => console.error("page error:", e));
    page.on("console", (m) => m.type() === "error" && console.error("page:", m.text()));
    await page.goto(pageUrl);
    await page.waitForFunction(() => window.rendererReady === true, null, { timeout: 60_000 });
    const n = await page.evaluate((f) => window.renderer.frameCount(f), fps);
    const seconds = (n / fps).toFixed(2);
    const outDir = path.join(here, "out");
    const base = `rijan-intro-${width}x${height}-${fps}fps`;
    const started = Date.now();

    if (args.format === "png") {
      const dir = path.resolve(args.out ?? path.join(outDir, base));
      fs.mkdirSync(dir, { recursive: true });
      for (let i = 0; i < n; i++) {
        const url = await page.evaluate(([i, f]) => window.renderer.frame(i, f), [i, fps]);
        fs.writeFileSync(path.join(dir, `frame_${String(i).padStart(5, "0")}.png`), Buffer.from(url.split(",")[1], "base64"));
        if (i % fps === 0) process.stdout.write(`\r  frame ${i}/${n}`);
      }
      console.log(`\nWrote ${n} PNG frames (${seconds}s at ${fps} fps) to ${dir}`);
      console.log(`Encode later with e.g.: ffmpeg -framerate ${fps} -i "${dir}/frame_%05d.png" -c:v libx264 -pix_fmt yuv420p -crf 16 out.mp4`);
    } else {
      await page.exposeFunction("__progress", (i, total) => process.stdout.write(`\r  frame ${i}/${total}`));
      const { codec, chunks } = await page.evaluate((f) => window.renderer.mp4(f, "__progress"), fps);
      const file = path.resolve(args.out ?? path.join(outDir, `${base}.mp4`));
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, Buffer.concat(chunks.map((c) => Buffer.from(c, "base64"))));
      const mb = (fs.statSync(file).size / 1e6).toFixed(1);
      console.log(`\nWrote ${file} (${seconds}s, ${n} frames, ${fps} fps, ${codec}, ${mb} MB)`);
    }
    console.log(`Rendered in ${((Date.now() - started) / 1000).toFixed(1)}s`);
  }
} finally {
  await browser.close();
  server.close();
}
