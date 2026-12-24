#!/usr/bin/env node
/**
 * Record a scroll-through video of each project for the "Selected work" previews.
 *
 *   node record.mjs                    # every project below
 *   node record.mjs hotel-pashupati    # only the slugs given
 *   node record.mjs --only desktop     # skip the phone recording
 *
 * For each project it loads the site in Google Chrome (headless), keeps the first few
 * seconds so loaders and intros show, then scrolls from top to bottom with real mouse-wheel
 * input at a steady speed (so scroll animations, pinned sections and smooth-scroll libraries
 * behave exactly as they do for a visitor). Frames come from Chrome's screencast with their
 * real timestamps and are resampled to a steady 30 fps, then encoded to MP4 in the browser.
 *
 * Writes:
 *   public/videos/work/<slug>-desktop.mp4   1280x800
 *   public/videos/work/<slug>-mobile.mp4    phone (390x844 CSS px at 2x)
 *   public/images/work/<slug>/cover.jpg, cover-mobile.jpg   first screen, used as posters
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { chromium } from "playwright-core";

const here = path.dirname(fileURLToPath(import.meta.url));
const site = path.resolve(here, "../..");
const allProjects = path.resolve(site, "..");

/**
 * Keep in sync with src/content/projects.ts.
 * `url` = live site. `dir` = a built folder served locally (absolute, or relative to "All Projects").
 */
const PROJECTS = [
  { slug: "hotel-pashupati", url: "https://hotelpashupati.com.np/" },
  { slug: "subina-aacharya", url: "https://subinaacharya.com.np/" },
  { slug: "ujjwal-rupakheti", url: "https://www.ujjwalrupakheti.com.np/" },
  // Renamed from Green Peace Lincoln College (2026-12-03); the source folder keeps its old name.
  { slug: "apple-ball-college", dir: process.env.ABC_DIST ?? "Green Peace Lincon College/dist", quality: "low" },
  { slug: "unspoken-poetry", url: "https://unspoken.ektukra.com/", quality: "low", hold: 7, stopBefore: "ektukra" },
  { slug: "storyteller-nepal", url: "https://storytellernepal.com/", quality: "low", stopBefore: "ektukra" },
  { slug: "quotes-nepal", url: "https://quotesnepal.com/", stopBefore: "ektukra" },
  // Rijan's rebuild, not the site at arko.com.np: record a production build of a copy (see README).
  { slug: "arko-studio", url: process.env.ARKO_DEMO_URL ?? "http://localhost:5066/" },
  // App with a login: a scripted tour instead of a scroll. Point it at a DEMO copy (see README).
  { slug: "hotel-pashupati-pos", url: process.env.POS_DEMO_URL ?? "http://localhost:3104/login", tour: "tours/hotel-pashupati-pos.mjs", devices: ["desktop"] },
  { slug: "real-estate-portal", url: process.env.REAL_DEMO_URL ?? "http://localhost:5099/register", tour: "tours/real-estate-portal.mjs", devices: ["desktop"] },
  { slug: "thuprai-replica", url: process.env.THUPRAI_DEMO_URL ?? "http://localhost:5055/", tour: "tours/thuprai-replica.mjs", devices: ["desktop"] },
];

const FPS = 30;
const LOAD_HOLD = 4; // minimum seconds recorded from navigation before scrolling starts
const HERO_HOLD = 2.5; // and at least this long after the page has finished loading (hero on screen)
const END_HOLD = 1.5; // seconds held at the bottom
const SCROLL_SECONDS = { min: 10, max: 34 }; // the scroll part is stretched / squeezed into this range
const DEVICES = {
  desktop: { viewport: { width: 1280, height: 800 }, scale: 1, mobile: false },
  mobile: { viewport: { width: 390, height: 844 }, scale: 2, mobile: true },
};

const { values: args, positionals } = parseArgs({ allowPositionals: true, options: { only: { type: "string" } } });
const kinds = args.only ? [args.only] : ["desktop", "mobile"];
const list = positionals.length ? PROJECTS.filter((p) => positionals.includes(p.slug)) : PROJECTS;

// ---------- static servers: built project folders, and the encoder page ----------
const types = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".avif": "image/avif", ".woff2": "font/woff2", ".json": "application/json", ".mp4": "video/mp4", ".glb": "model/gltf-binary" };
function serve(root, spa) {
  const server = http.createServer((req, res) => {
    const url = decodeURIComponent(new URL(req.url, "http://x").pathname);
    let file = path.resolve(root, "." + (url === "/" ? "/index.html" : url));
    const missing = !file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory();
    if (missing && !spa) return res.writeHead(404).end();
    if (missing) file = path.join(root, "index.html");
    res.writeHead(200, { "content-type": types[path.extname(file).toLowerCase()] ?? "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise((r) => server.listen(0, "127.0.0.1", () => r(server)));
}
const origin = (s) => `http://127.0.0.1:${s.address().port}`;

/** Record one site on one device. Returns the frames ([{ t, data }]) and page height. */
async function record(browser, url, kind, posterPath, project = {}) {
  const d = DEVICES[kind];
  const ctx = await browser.newContext({ viewport: d.viewport, deviceScaleFactor: d.scale, isMobile: d.mobile, hasTouch: d.mobile });
  // Hide the Next.js development badge when recording local dev servers.
  await ctx.addInitScript(() => {
    const css = "nextjs-portal{display:none!important}";
    const add = () => document.head && document.head.append(Object.assign(document.createElement("style"), { textContent: css }));
    if (document.head) add();
    else document.addEventListener("DOMContentLoaded", add);
  });
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  const frames = [];
  let t0 = null;
  cdp.on("Page.screencastFrame", ({ data, sessionId, metadata }) => {
    cdp.send("Page.screencastFrameAck", { sessionId }).catch(() => {});
    if (t0 === null) t0 = metadata.timestamp;
    frames.push({ t: metadata.timestamp - t0, data });
  });
  await cdp.send("Page.startScreencast", {
    format: "jpeg",
    quality: 82,
    maxWidth: d.viewport.width * d.scale,
    maxHeight: d.viewport.height * d.scale,
    everyNthFrame: 1,
  });
  const started = Date.now();
  await page.goto(url, { waitUntil: "commit", timeout: 60_000 });
  await page.waitForLoadState("load", { timeout: 60_000 }).catch(() => {});
  const elapsed = () => (Date.now() - started) / 1000;
  if (project.tour) {
    // Scripted walkthrough (apps behind a login). The poster is taken at the end,
    // unless the tour calls poster() at a better moment (e.g. on the home screen).
    const { default: tour } = await import(path.join(here, project.tour));
    await page.waitForTimeout(800);
    let posterTaken = false;
    const poster = async () => {
      await page.screenshot({ path: posterPath, type: "jpeg", quality: 82 });
      posterTaken = true;
    };
    await tour(page, { desktop: kind === "desktop", poster });
    if (!posterTaken) await page.screenshot({ path: posterPath, type: "jpeg", quality: 82 });
    const endAt = elapsed() + END_HOLD;
    while (elapsed() < endAt) await page.waitForTimeout(50);
    await cdp.send("Page.stopScreencast");
    await ctx.close();
    return { frames, height: d.viewport.height, duration: elapsed() };
  }
  const holdUntil = Math.max(LOAD_HOLD, elapsed() + (project.hold ?? HERO_HOLD));
  while (elapsed() < holdUntil) await page.waitForTimeout(50);
  await page.screenshot({ path: posterPath, type: "jpeg", quality: 82 });

  // Scroll top to bottom with the mouse wheel at a steady speed.
  // With `stopBefore`, the scroll ends just above the first visible text or logo that contains that word.
  const metrics = () =>
    page.evaluate((word) => {
      const h = document.documentElement.scrollHeight;
      let max = h - window.innerHeight;
      if (word) {
        const cap = (el) => {
          const box = el.getBoundingClientRect();
          if (box.width && box.height) max = Math.min(max, Math.max(0, box.top + window.scrollY - window.innerHeight - 60));
        };
        // Logos count too: images and links whose alt text, label or address contains the word.
        for (const el of document.querySelectorAll("main img, footer img, footer a")) {
          const own = [el.alt, el.title, el.getAttribute("aria-label"), el.getAttribute("src"), el.getAttribute("href")].join(" ").toLowerCase();
          if (own.replaceAll(location.hostname, "").includes(word)) cap(el);
        }
        const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        while (walk.nextNode()) {
          const n = walk.currentNode;
          if (!n.textContent.toLowerCase().includes(word) || /^(SCRIPT|STYLE|NOSCRIPT)$/.test(n.parentElement.tagName)) continue;
          cap(n.parentElement);
        }
      }
      return { y: window.scrollY, max, h };
    }, project.stopBefore ?? "");
  let m = await metrics();
  const seconds = Math.min(SCROLL_SECONDS.max, Math.max(SCROLL_SECONDS.min, m.max / (kind === "desktop" ? 650 : 900)));
  const tick = 0.04;
  await page.mouse.move(d.viewport.width / 2, d.viewport.height / 2);
  const scrollStart = elapsed();
  let stuck = 0;
  let lastY = -1;
  while (elapsed() - scrollStart < seconds * 2.2) {
    m = await metrics(); // pages can grow as content loads
    if (m.y >= m.max - 2) break;
    // Speed adapts to the remaining distance and time, so pages that grow still finish in time.
    const remainingTime = Math.max(seconds - (elapsed() - scrollStart), 1.5);
    const delta = Math.max(8, ((m.max - m.y) / remainingTime) * tick);
    await page.mouse.wheel(0, delta);
    await page.waitForTimeout(tick * 1000);
    stuck = Math.abs(m.y - lastY) < 1 ? stuck + 1 : 0;
    lastY = m.y;
    if (stuck > 60) break; // the page stopped scrolling (scroll-jacked or ended)
  }
  const endAt = elapsed() + END_HOLD;
  while (elapsed() < endAt) await page.waitForTimeout(50);
  await cdp.send("Page.stopScreencast");
  await ctx.close();
  return { frames, height: m.h, duration: elapsed() };
}

/** Resample variable-rate screencast frames to a steady FPS and encode to MP4 in the encoder page. */
async function encode(encPage, frames, kind, file) {
  const d = DEVICES[kind];
  const w = d.viewport.width * d.scale;
  const h = d.viewport.height * d.scale;
  const codec = await encPage.evaluate(([w, h, fps]) => window.enc.start(w, h, fps), [w, h, FPS]);
  const total = frames.at(-1).t + END_HOLD * 0.5;
  const n = Math.round(total * FPS);
  let fi = 0;
  let drawn = -1;
  for (let k = 0; k < n; k++) {
    const t = k / FPS;
    while (fi + 1 < frames.length && frames[fi + 1].t <= t) fi++;
    if (fi !== drawn) {
      await encPage.evaluate(([b, t, dt]) => window.enc.add(b, t, dt), [frames[fi].data, t, 1 / FPS]);
      drawn = fi;
    } else {
      await encPage.evaluate(([t, dt]) => window.enc.repeat(t, dt), [t, 1 / FPS]);
    }
  }
  const chunks = await encPage.evaluate(() => window.enc.finish());
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, Buffer.concat(chunks.map((c) => Buffer.from(c, "base64"))));
  return { codec, seconds: n / FPS, mb: fs.statSync(file).size / 1e6 };
}

const browser = await chromium.launch({ channel: "chrome", args: ["--autoplay-policy=no-user-gesture-required", "--hide-scrollbars"] });
const encServer = await serve(here, false);
try {
  for (const project of list) {
    let server;
    try {
      let url = project.url;
      if (project.dir) {
        const root = path.isAbsolute(project.dir) ? project.dir : path.join(allProjects, project.dir);
        server = await serve(root, true);
        url = origin(server) + "/";
      }
      for (const kind of kinds.filter((k) => !project.devices || project.devices.includes(k))) {
        const posterDir = path.join(site, "public/images/work", project.slug);
        fs.mkdirSync(posterDir, { recursive: true });
        const rec = await record(browser, url, kind, path.join(posterDir, kind === "desktop" ? "cover.jpg" : "cover-mobile.jpg"), project);
        const encPage = await browser.newPage();
        await encPage.goto(origin(encServer) + "/encoder.html" + (project.quality === "low" ? "?q=low" : ""));
        await encPage.waitForFunction(() => window.encReady === true);
        const out = path.join(site, "public/videos/work", `${project.slug}-${kind}.mp4`);
        const r = await encode(encPage, rec.frames, kind, out);
        await encPage.close();
        console.log(`✓ ${project.slug} ${kind}: ${r.seconds.toFixed(1)}s, ${rec.frames.length} source frames, page ${rec.height}px, ${r.codec}, ${r.mb.toFixed(1)} MB`);
      }
    } catch (e) {
      console.error(`✗ ${project.slug}: ${e.message.split("\n")[0]}`);
    } finally {
      server?.close();
    }
  }
} finally {
  await browser.close();
  encServer.close();
}
