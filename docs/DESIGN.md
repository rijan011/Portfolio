# Design system: rijanbhattarai.com.np

## Direction (revised again 2026-11-21, per Rijan)

**Clean light theme + Casa Momo intro and hero + Rijan's own content.** The WebGL world (RB monogram, streaks, shards), the pinned marquee and the blinds wipe were removed as too busy; three.js is no longer a dependency. The intro screen stays dark; everything after the hero is light paper.

| Source | What we took (mechanics and feel, never their assets or code) |
|---|---|
| Casa Momo | Flared-serif uppercase wordmark; the split intro (name fades in centred, words separate around a pill window that grows to a full-bleed hero, words end in the corners); sticky hero that dims as content rides over it; word-by-word statement; compact nav pill; small chips; "Hi, I'm …" host section; numbered philosophy |
| Trionn (kept, light) | Fact cards that tilt up into place; blur-to-sharp letter reveal on "Selected work"; split layout with a centre rule; words drifting sideways on scroll |
| rijanbhattarai.com.np | Portraits (`/public/images/rijan-portrait.jpg`, `rijan-suit.png`); tagline; (OUTDATED old-site claims, do not reuse: 5 years, 30+ websites, 50+ GitHub repos, BSc CS at Tribhuvan University; see site.ts for the confirmed facts); certifications; projects; phone and socials |

## Home page order

1. Intro + sticky photo hero
2. Statement
3. Word drift (Develop + Design + Rank + Grow)
4. Key facts (cards tilt up gently)
5. "Hi, I'm Rijan"
6. Selected work
7. Services list
8. Philosophy
9. FAQ
10. Footer

## Tokens (`src/app/globals.css`)

**Color (light theme, semantic)**

| Token | Value | Role |
|---|---|---|
| `bg` | `#f6f1e7` | Page |
| `surface` / `surface-2` | `#ede6d7` / `#e4dccb` | Cards, chips |
| `fg` | `#141507` | Text, primary buttons |
| `fg-dim` / `fg-faint` | 70% / 64% | Secondary text |
| `line` | 12% | Rules |
| `terra` | `#96482a` | Accent, hover |
| `night` / `ivory` | `#0e1201` / `#fff3cd` | Intro screen and text over the hero photo only |

**Type**

| Face | Job |
|---|---|
| Marcellus | Wordmark, big uppercase words |
| Hanken Grotesk 300–400 | Everything else |
| Gloock | Occasional numerals |
| Martian Mono | Data |

**Shape**

| Element | Radius |
|---|---|
| Buttons | 5px, with a ↗ mark |
| Chips | 6px |
| Images and cards | 8px |

**Motion**
- Lenis + GSAP ScrollTrigger/SplitText; R3F for the world.
- The intro runs on the first visit to `/` only (`html.intro-run`), with a CSS fail-safe.
- The WebGL bundle loads on first scroll.
- Everything respects `prefers-reduced-motion`.
