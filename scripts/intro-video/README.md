# Intro video renderer

Renders the home-page intro (dark shroud, RIJAN BHATTARAI reveal, words to the corners,
rounded aperture opening onto the hero) as a video, with Three.js in headless Chrome.

Every frame is computed from `t = frame / fps` only, so renders are frame-accurate and
repeatable: two renders produce byte-identical frames.

## Use

```bash
cd scripts/intro-video
npm install                      # once (three, mediabunny, playwright-core)
npm run render                   # out/rijan-intro-1920x1080-60fps.mp4
node render.mjs --width 1280 --height 720 --fps 30
node render.mjs --format png     # PNG sequence in out/<name>/
node render.mjs --motion site    # website path: slide to the edges, then straight up/down
node render.mjs --lead-in 0      # start on the dark screen (no finished hero at the start)
node render.mjs --preview        # visible window, loops in real time
```

Needs Google Chrome installed. MP4 is encoded in the page with WebCodecs (H.264, falling
back to VP9 or AV1).

## Files

| File | What it is |
|---|---|
| `config.js` | Words, nav, tagline, hero image, colours, depths, timeline. Edit this. |
| `scene.js` | The Three.js scene; `renderFrame(t)` places everything for time `t`. |
| `main.js` / `index.html` | Page that exports frames (MP4 via Mediabunny, or PNG). |
| `render.mjs` | CLI: serves the files, drives Chrome, writes the output. |

## Scene

| Layer | Depth (z) | Content |
|---|---|---|
| Hero backdrop | -2.0 | `config.hero` image, settles from 1.06x to 1x as it is revealed |
| Hero UI | -1.0 | Nav pill (top right), tagline and button (bottom left) |
| Shroud | +1.0 | `#111204` plane; rounded-box SDF aperture, same maths as the site's `inset(p% round p*40px)` |
| Words | +1.5 | RIJAN / BHATTARAI in Marcellus, `#FFF3CD` |

Colours are written to the frame untouched (no tone mapping, no lighting), so the hex
values in `config.js` are exactly what appears in the video.

## Timeline (defaults, 7.45 s)

| Time | What happens |
|---|---|
| 0.00 to 2.00 | Finished hero (lead-in) |
| 2.00 to 2.35 | Shroud covers it |
| 2.35 to 3.50 | Wordmark revealed left to right on the centred line |
| 3.70 to 5.20 | Words travel to the corners and grow to full size (power3.inOut) |
| 4.20 to 5.40 | Aperture opens from the centre (power3.inOut) |
| 5.00 to 5.80 | Nav, tagline and button rise in |
| 5.80 to 7.45 | Hold |
