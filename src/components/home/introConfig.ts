/**
 * Loading animation + hero settings, measured frame by frame from casamomo.at
 * (1440x900). The code in Hero.tsx reads everything from this object.
 *
 * One GSAP timeline, the same two word elements throughout (never resized):
 *  1. Dark screen. Letters of both words rise in (90px lower, 2deg skew, transparent)
 *     with a stagger; the second word starts a little after the first.
 *  2. Short hold.
 *  3. Words slide sideways to their final x positions (screen edges), still centred.
 *  4. Just before the slide ends, word 1 rises to the top-left and word 2 drops to the
 *     bottom-right. Together with it, the media opens with
 *     clip-path: inset(p% round p*40px), p: 50% -> 0%: a rounded rectangle in the
 *     viewport's proportions that starts as a stadium pill and loses its corners as it
 *     fills the screen. The media fades in from 0 while it opens.
 *  5. Navigation, description and button fade up.
 */
export const introConfig = {
  // ---- Brand words -------------------------------------------------------------
  words: ["Rijan", "Bhattarai"] as const,
  /** Read once by screen readers instead of the animated letters. */
  label: "Rijan Bhattarai",

  // ---- Colours ---------------------------------------------------------------
  colors: {
    background: "#111204", // intro screen (casamomo.at uses rgb(14,18,1))
    text: "#FFF3CD", // wordmark + text over the hero media (warm ivory)
  },

  // ---- Type ------------------------------------------------------------------
  /**
   * BRAND FONT PLACEHOLDER: Marcellus (Google Fonts via next/font in app/layout.tsx).
   * To swap it: load your font in layout.tsx with `variable: "--font-brand"` and
   * set fontFamily to "var(--font-brand)".
   */
  fontFamily: "var(--font-marcellus), Georgia, serif",
  /**
   * Word size, unchanged from the centred line to the corners (as on casamomo.at).
   * Sized so both words on one line fill about 77% of the viewport width.
   */
  wordSize: "clamp(2.6rem, 9.4vw, 11rem)",
  /** Centred line: share of viewport width, and a hard cap in px. */
  lineWidth: 0.78,
  lineMaxPx: 1300,
  /** Gap between the words on the centred line, as a share of viewport width. */
  wordGap: 0.047,

  // ---- Spacing ---------------------------------------------------------------
  /** Final edge spacing (px). Safe-area insets are added on top. casamomo.at: 48px. */
  edgeDesktop: 48,
  edgeMobile: 22,
  mobileBreakpoint: 768,

  // ---- Letters (step 1) --------------------------------------------------------
  letters: {
    fromYPercent: 42, // ~90px on a 216px line at 1440px wide
    fromSkewY: 2, // degrees
    duration: 0.9,
    stagger: 0.035,
    secondWordDelay: 0.23, // second word starts this long after the first
    ease: "power3.out",
  },

  // ---- Timing (seconds) --------------------------------------------------------
  startDelay: 0.15,
  hold: 0.15, // after the last letter settles
  spreadDuration: 1.2, // words slide to the screen edges
  /**
   * Seconds the corner move overlaps the end of the slide. 0 = straight lines (slide fully
   * sideways, then straight up/down). Any overlap rounds the corner into a curve.
   */
  travelOverlap: 0,
  travel: 1.5, // corner move + opening
  uiIn: 0.7,
  uiStagger: 0.08,
  /** Phones run the whole timeline slightly faster. */
  mobileTimeScale: 1.15,
  /** Never wait longer than this for font / poster before starting (ms). */
  assetTimeoutMs: 1200,

  // ---- Easing ----------------------------------------------------------------
  easeSpread: "power2.inOut",
  easeTravel: "power2.inOut",
  easeUi: "power2.out",

  // ---- Media reveal (step 4) -----------------------------------------------------
  mask: {
    /** Corner radius in px per 1% of inset (casamomo.at: 40). Radius is capped at half the height, so it starts as a pill. */
    radiusPerPercent: 40,
    /**
     * Media opacity fades 0 -> 1 starting this long after the opening begins...
     * (casamomo.at frames: the media is already bright inside the small pill)
     */
    fadeDelay: 0.05,
    /** ...over this long. */
    fadeDuration: 0.45,
  },

  // ---- Media -----------------------------------------------------------------
  /**
   * HERO VIDEO: a glass dome lifted off a young plant. It never plays by itself: the
   * scroll drives it (forward when scrolling down, in reverse when scrolling up), see
   * `scroll` below. Every 3rd frame is a key frame so any frame shows at once, and the
   * clip is trimmed to the 5.7s that move. Re-encode from media-originals/ with
   * scripts/scroll-video/encode.mjs. Each screen loads one size, so it is never stretched:
   * 4K for screens over ~2000 device pixels wide (Retina laptops, big monitors, ~8 MB),
   * 1920px for the rest (~3.8 MB), 1280px for phones (~2.3 MB).
   * Skipped on slow connections and with reduced motion (the poster stays).
   */
  video: "/videos/hero/grow-1920.mp4",
  videoLarge: "/videos/hero/grow-3840.mp4",
  /** Device pixels across the screen above which videoLarge is used. */
  videoLargeFrom: 2000,
  videoMobile: "/videos/hero/grow-1280.mp4",
  /** First frame of the 4K hero video (seamless hand-over; written by the same encode script). next/image resizes it per screen. */
  poster: "/images/hero/grow-first-frame.jpg",
  mediaAlt: "Rijan Bhattarai, full-stack developer and SEO expert in Kathmandu",
  mediaPosition: "50% 50%",

  // ---- Scroll scene ------------------------------------------------------------
  /**
   * After the intro the hero stays pinned while scrolling plays the video (it never moves
   * or zooms), then "It's time to grow" rises into the middle as the video ends. The page
   * then slides up over it as usual.
   */
  scroll: {
    /** Lines of the closing title (shown centred, one under the other). */
    lines: ["It's time", "to grow"] as const,
    /** Scroll length of the scene, in screen heights. */
    screens: 2.6,
    screensMobile: 2.2,
    /** Share of the scene that plays the video; the rest holds the last frame with the title. */
    videoEnd: 0.74,
    /** Title letters rise in over this part of the scene (as the video reaches its end). */
    titleFrom: 0.64,
    titleTo: 0.9,
  },

  // ---- Copy ------------------------------------------------------------------
  description: "Full-Stack Web Developer & AEO/GEO Strategist in Kathmandu, Nepal",
  cta: { label: "Start a project", href: "/contact" },

  /** Like casamomo.at, play on every full load of the home page. Set true to play once per browser session. */
  oncePerSession: false as boolean,
  storageKey: "rb-intro",
} as const;
