/**
 * Everything the intro video renders, in one place.
 *
 * Pixel values are given for a 1440px-wide design (the width the website's intro was tuned
 * at) and are scaled to the output width, so 1280x720 and 1920x1080 frame the same way.
 * All times are in seconds.
 */
export const CONFIG = {
  // ---- Content (from the website) -----------------------------------------------
  words: ["RIJAN", "BHATTARAI"],
  nav: ["Work", "Services", "About", "Pricing", "Blog"],
  navCta: "Hire me ↗",
  tagline: ["Full-Stack Developer & SEO Expert in", "Kathmandu, Nepal"],
  cta: "Start a project ↗",
  /** Hero backdrop (Layer 1). Path is relative to the project root. */
  hero: "/public/images/hero/hero-glass-sphere.jpg",
  /** Where the hero image is anchored when it is cropped to fill the frame (0-1). */
  heroFocus: [0.5, 0.5],

  // ---- Colour (written to the frame exactly, no tone mapping) -------------------
  colors: {
    shroud: "#111204", // website intro background (deep olive-black)
    word: "#FFF3CD", // website wordmark ivory
    paper: "#F6F1E7",
    ink: "#141507",
  },

  // ---- Type ----------------------------------------------------------------------
  fonts: {
    word: { family: "Marcellus", url: "assets/Marcellus-Regular.woff2" },
    ui: { family: "Hanken Grotesk", url: "assets/HankenGrotesk-Variable.woff2" },
  },
  design: {
    width: 1440,
    wordPx: 135.4, // website: clamp(2.6rem, 9.4vw, 11rem) at 1440px
    edge: 48, // final distance of the words from the frame edges
    wordGap: 0.047, // gap between the words on the centred line, share of frame width
    lineMaxShare: 0.78, // the centred line never exceeds this share of the frame width
    uiEdge: 32, // nav + copy distance from the frame edges
    radiusPerPercent: 40, // aperture corner radius per 1% of inset (website mask)
  },

  // ---- 3D layout (Z-space). Camera sits on +Z looking at the origin. -------------
  camera: {
    fov: 28,
    z: 10,
    /** Slow push-in while the aperture opens; gives the layers a little parallax. */
    dolly: 0.14,
  },
  depth: {
    hero: -2.0, // Layer 1: backdrop
    ui: -1.0, // Layer 2: nav, tagline, button
    shroud: 1.0, // Layer 4: dark shroud with the rounded aperture
    words: 1.5, // Layer 3: the two word planes, in front of the shroud
  },

  // ---- Timeline --------------------------------------------------------------------
  /**
   * Seconds of finished hero shown before the intro begins (the "settled state"),
   * then how long the shroud takes to cover it. Set leadIn to 0 to start on the dark screen.
   */
  leadIn: 2.0,
  shroudIn: 0.35,
  /** Times below are measured from the moment the shroud fully covers the frame (T0). */
  timeline: {
    sweep: { start: 0.0, duration: 1.15, ease: "power2.inOut" }, // wordmark reveal, left to right
    split: { start: 1.35, duration: 1.5, ease: "power3.inOut" }, // words to their corners
    aperture: { start: 1.85, duration: 1.2, ease: "power3.inOut" }, // rounded opening
    ui: { start: 2.65, duration: 0.7, stagger: 0.1, ease: "power2.out", rise: 14 },
    hold: 1.65, // finished hero held at the end
  },
  /** Sweep feather, in design px: how soft the left-to-right reveal edge is. */
  sweepFeather: 90,
  /** Word scale on the centred line; they grow to 1 as they reach the corners. */
  wordScaleFrom: 0.86,
  /**
   * "diagonal": each word travels in one straight line from the centre to its corner.
   * "site": like the website, a straight slide to the edges, then straight up / down.
   */
  motion: "diagonal",
  /** Hero backdrop settles from this scale to 1 while the aperture opens. */
  heroScaleFrom: 1.06,
};
