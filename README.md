# Rijan Bhattarai — Developer Portfolio & Scrollytelling Experience

A refined, high-performance developer portfolio featuring a Casa Momo-inspired cinematic loading animation, scroll-scrubbed 3D transformation hero, and a clean **Light Mode** aesthetic powered by **Next.js 16 (App Router)**, **React 19**, and **Tailwind CSS**.

---

## 🎨 Design Direction & Light Theme

- **Base Canvas**: Soft, elegant light linen background (`#FAF8F2` / `#FFFDF8`).
- **4-Color Accent Palette**:
  - `#FFF9D2` — Warm Soft Cream / Ivory (initial loading screen, warm pill accents)
  - `#FFEBCC` — Warm Apricot / Peach (subtle warm badges and gradient accents)
  - `#BFDDF0` — Soft Sky Ice Pastel (refined card borders, subtle backgrounds)
  - `#8CC0EB` — Vibrant Celestial Sky Blue (primary interactive elements, focus states, CTAs)
- **High-Contrast Editorial Typography**:
  - Luxury serif headings in deep dark olive (`#111204`).
  - Warm charcoal body text (`#383B22` / `#4E5136`) for optimal readability.

---

## 🎬 Cinematic Hero & Entrance Sequence

1. **Initial Screen**:
   - Solid warm ivory cream screen (`#FFF9D2`) covers the viewport on first paint with zero flash of underlying content.
   - Pinned single-line `RIJAN BHATTARAI` in deep luxury serif typography with staggered letter entrance.
2. **Horizontal Word Separation**:
   - `RIJAN` glides outward to the left, `BHATTARAI` to the right along the horizontal center line.
3. **Aperture Media Reveal**:
   - At the exact moment both words reach their horizontal separation ends, the center aperture reveals the 3D sphere transformation video.
   - Aperture expands outward into a rounded rectangle and then full viewport.
4. **Autonomous Intro & Scroll Scrubbing**:
   - 1.0 second of autonomous video playback begins on aperture opening without requiring scrolling.
   - From 1.0s forward, user scroll scrubs the video smoothly up to a strict cap of 9.5s.
   - As the video fills the screen, corner typography glides to the corners with high-contrast legibility.
5. **Clean Section Scroll**:
   - Pinned hero track scrolls directly and smoothly into the light mode sections below (**About**, **Skills**, **Projects**, **Experience**, **Contact**, and **Footer**).

## 🚀 Running the Project

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start
```

Preview live at **[http://localhost:3000](http://localhost:3000)**.
