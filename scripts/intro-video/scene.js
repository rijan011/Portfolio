import * as THREE from "three";
import { CONFIG as C } from "./config.js";

/*
 * The preloader-to-hero transition as a Three.js scene.
 * renderFrame(t) sets every property from `t` alone (no clock, no frame deltas),
 * so frame N is always identical no matter how fast it is rendered.
 *
 * Depth layers (camera on +Z looking at the origin):
 *   z = -2.0  hero backdrop (image)
 *   z = -1.0  hero UI: nav pill (top right), tagline + button (bottom left)
 *   z = +1.0  shroud: full-frame dark plane with a rounded-box SDF aperture
 *   z = +1.5  the two word planes
 *
 * Layout is done in screen pixels, then mapped to world units at each plane's depth,
 * so everything lands exactly where the 2D design says at the final camera position.
 */

// ---------- easing + timing helpers ----------
const EASE = {
  linear: (t) => t,
  "power2.out": (t) => 1 - (1 - t) ** 2,
  "power3.out": (t) => 1 - (1 - t) ** 3,
  "power2.inOut": (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2),
  "power3.inOut": (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2),
};
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const lerp = (a, b, q) => a + (b - a) * q;
/** Eased progress (0-1) of a step that starts at `start` and lasts `duration`. */
const progress = (t, start, duration, ease = "linear") => EASE[ease](clamp01((t - start) / duration));

// ---------- shaders ----------
const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

/** Canvas-texture plane with opacity and an optional screen-space left-to-right sweep. */
const textureFragment = /* glsl */ `
  uniform sampler2D map;
  uniform float uOpacity;
  uniform float uSweep;     // 0 = hidden, 1 = fully revealed
  uniform vec2 uSweepRange; // screen x (px) where the sweep starts and ends
  uniform float uFeather;   // softness of the sweep edge (px)
  varying vec2 vUv;
  void main() {
    vec4 c = texture2D(map, vUv);
    float edge = mix(uSweepRange.x - uFeather, uSweepRange.y + uFeather, uSweep);
    float reveal = 1.0 - smoothstep(edge - uFeather, edge + uFeather, gl_FragCoord.x);
    gl_FragColor = vec4(c.rgb, c.a * uOpacity * reveal);
  }
`;

/**
 * Shroud with a rounded-box aperture, worked out in screen pixels (gl_FragCoord), so the
 * opening is exact whatever the camera does. Matches the website's
 * clip-path: inset(p% round p*40px), p going 50% -> 0%.
 */
const shroudFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform vec2 uResolution;
  uniform vec2 uHalf;     // aperture half-size (px)
  uniform float uRadius;  // aperture corner radius (px)
  float sdRoundedBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }
  void main() {
    vec2 p = gl_FragCoord.xy - 0.5 * uResolution;
    float d = sdRoundedBox(p, uHalf, uRadius);
    float outside = uHalf.x <= 0.0 ? 1.0 : smoothstep(-0.75, 0.75, d); // 1.5px anti-aliased edge
    gl_FragColor = vec4(uColor, outside * uOpacity);
  }
`;

/** "#rrggbb" -> raw sRGB 0-1 values. Shaders write these straight to the frame, so the hex is exact. */
const srgb = (h) => new THREE.Vector3(...[1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255));

// ---------- canvas drawing helpers ----------
function makeCanvasTexture(canvas) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.NoColorSpace; // write the canvas' sRGB values out untouched
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = 8;
  tex.premultiplyAlpha = false;
  tex.needsUpdate = true;
  return tex;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

/**
 * @param {{ width: number, height: number, motion?: string, leadIn?: number, hero?: string }} opts
 */
export async function createScene(opts) {
  const W = opts.width;
  const H = opts.height;
  const motion = opts.motion ?? C.motion;
  const leadIn = opts.leadIn ?? C.leadIn;
  const shroudIn = leadIn > 0 ? C.shroudIn : 0;
  const T0 = leadIn + shroudIn;
  const tl = C.timeline;
  const u = W / C.design.width; // design px -> output px
  const DPR = 2; // text is drawn at 2x and mipmapped down for clean edges

  // Fonts must be ready before any text is measured or drawn.
  for (const f of Object.values(C.fonts)) {
    const face = new FontFace(f.family, `url(${f.url})`, { weight: "100 900" });
    document.fonts.add(await face.load());
  }

  // ---------- renderer + camera ----------
  const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, alpha: false });
  renderer.setPixelRatio(1);
  renderer.setSize(W, H, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.setClearColor(C.colors.shroud, 1);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(C.camera.fov, W / H, 0.1, 100);
  const camFinal = C.camera.z - C.camera.dolly; // layout is exact at the final camera position
  const tanHalf = Math.tan(THREE.MathUtils.degToRad(C.camera.fov / 2));
  /** World units per screen px for a plane at depth z (camera at camZ). */
  const pxToWorld = (z, camZ = camFinal) => (2 * (camZ - z) * tanHalf) / H;
  /** Place a 1x1 plane by its centre and size in screen px at depth z. */
  const placePx = (mesh, cx, cy, w, h, z) => {
    const k = pxToWorld(z);
    mesh.position.set((cx - W / 2) * k, (H / 2 - cy) * k, z);
    mesh.scale.set(w * k, h * k, 1);
  };

  const plane = new THREE.PlaneGeometry(1, 1);
  const texturePlane = (texture, renderOrder) => {
    const mat = new THREE.ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: textureFragment,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      uniforms: {
        map: { value: texture },
        uOpacity: { value: 1 },
        uSweep: { value: 1 },
        uSweepRange: { value: new THREE.Vector2(0, W) },
        uFeather: { value: 0.001 },
      },
    });
    const mesh = new THREE.Mesh(plane, mat);
    mesh.renderOrder = renderOrder;
    scene.add(mesh);
    return mesh;
  };

  // ---------- Layer 1: hero backdrop ----------
  const heroTex = await new THREE.TextureLoader().loadAsync(opts.hero ?? C.hero);
  heroTex.colorSpace = THREE.SRGBColorSpace;
  heroTex.anisotropy = 8;
  const hero = new THREE.Mesh(plane, new THREE.MeshBasicMaterial({ map: heroTex, depthWrite: false, depthTest: false }));
  hero.renderOrder = 0;
  scene.add(hero);
  {
    // Cover-fit the image, sized for the farthest camera position so it always fills the frame.
    const k = pxToWorld(C.depth.hero, C.camera.z);
    hero.scale.set(W * k, H * k, 1);
    hero.position.set(0, 0, C.depth.hero);
    const imgAspect = heroTex.image.width / heroTex.image.height;
    const frameAspect = W / H;
    if (imgAspect > frameAspect) heroTex.repeat.set(frameAspect / imgAspect, 1);
    else heroTex.repeat.set(1, imgAspect / frameAspect);
    heroTex.offset.set((1 - heroTex.repeat.x) * C.heroFocus[0], (1 - heroTex.repeat.y) * (1 - C.heroFocus[1]));
  }
  const heroBase = hero.scale.clone();

  // ---------- Layer 2: hero UI (drawn once into canvases) ----------
  const uiFont = (px, weight = 400) => `${weight} ${px}px "${C.fonts.ui.family}"`;

  // Nav pill (top right), styled like the website's light glass nav.
  const navMesh = (() => {
    const fs = 15 * u, padX = 12 * u, padY = 8 * u, inner = 4 * u, ctaPadX = 14 * u;
    const m = document.createElement("canvas").getContext("2d");
    m.font = uiFont(fs);
    const itemW = C.nav.map((l) => m.measureText(l).width + padX * 2);
    const ctaW = m.measureText(C.navCta).width + ctaPadX * 2;
    const itemH = fs * 1.2 + padY * 2;
    const w = itemW.reduce((a, b) => a + b, 0) + ctaW + inner * 3;
    const h = itemH + inner * 2;
    const cv = Object.assign(document.createElement("canvas"), { width: Math.ceil(w * DPR), height: Math.ceil(h * DPR) });
    const ctx = cv.getContext("2d");
    ctx.scale(DPR, DPR);
    roundRect(ctx, 0.5, 0.5, w - 1, h - 1, 6 * u);
    ctx.fillStyle = "rgba(246, 241, 231, 0.82)";
    ctx.fill();
    ctx.strokeStyle = "rgba(20, 21, 7, 0.12)";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.font = uiFont(fs);
    ctx.textBaseline = "middle";
    let x = inner;
    C.nav.forEach((label, i) => {
      ctx.fillStyle = "rgba(20, 21, 7, 0.8)";
      ctx.fillText(label, x + padX, h / 2);
      x += itemW[i];
    });
    x += inner;
    roundRect(ctx, x, inner, ctaW, itemH, 5 * u);
    ctx.fillStyle = C.colors.ink;
    ctx.fill();
    ctx.fillStyle = C.colors.paper;
    ctx.fillText(C.navCta, x + ctaPadX, h / 2);
    const mesh = texturePlane(makeCanvasTexture(cv), 1);
    mesh.userData = { w, h, cx: W - C.design.uiEdge * u - w / 2, cy: C.design.uiEdge * u + h / 2 };
    return mesh;
  })();

  // Tagline + button (bottom left).
  const copyMesh = (() => {
    const fs = 14 * u, lh = fs * 1.35, btnFs = 13 * u, btnPadX = 12 * u, btnPadY = 7 * u, gap = 14 * u;
    const m = document.createElement("canvas").getContext("2d");
    m.font = uiFont(fs);
    const textW = Math.max(...C.tagline.map((l) => m.measureText(l).width));
    m.font = uiFont(btnFs, 500);
    const btnW = m.measureText(C.cta).width + btnPadX * 2;
    const btnH = btnFs * 1.2 + btnPadY * 2;
    const w = Math.max(textW, btnW) + 2;
    const h = lh * C.tagline.length + gap + btnH + 2;
    const cv = Object.assign(document.createElement("canvas"), { width: Math.ceil(w * DPR), height: Math.ceil(h * DPR) });
    const ctx = cv.getContext("2d");
    ctx.scale(DPR, DPR);
    ctx.font = uiFont(fs);
    ctx.textBaseline = "top";
    ctx.fillStyle = C.colors.word;
    C.tagline.forEach((line, i) => ctx.fillText(line, 0, i * lh));
    const by = lh * C.tagline.length + gap;
    roundRect(ctx, 0, by, btnW, btnH, 5 * u);
    ctx.fillStyle = C.colors.word;
    ctx.fill();
    ctx.font = uiFont(btnFs, 500);
    ctx.textBaseline = "middle";
    ctx.fillStyle = C.colors.ink;
    ctx.fillText(C.cta, btnPadX, by + btnH / 2);
    const mesh = texturePlane(makeCanvasTexture(cv), 1);
    mesh.userData = { w, h, cx: C.design.edge * u + w / 2, cy: H - C.design.edge * u - h / 2 };
    return mesh;
  })();

  // ---------- Layer 4: shroud ----------
  const shroud = new THREE.Mesh(
    plane,
    new THREE.ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: shroudFragment,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      uniforms: {
        uColor: { value: srgb(C.colors.shroud) },
        uOpacity: { value: 1 },
        uResolution: { value: new THREE.Vector2(W, H) },
        uHalf: { value: new THREE.Vector2(0, 0) },
        uRadius: { value: 0 },
      },
    }),
  );
  shroud.renderOrder = 2;
  {
    // Oversized so it covers the frame from every camera position; the aperture itself is in screen px.
    const k = pxToWorld(C.depth.shroud, C.camera.z);
    shroud.scale.set(W * k * 1.3, H * k * 1.3, 1);
    shroud.position.set(0, 0, C.depth.shroud);
  }
  scene.add(shroud);

  // ---------- Layer 3: the two words ----------
  const wordPx = C.design.wordPx * u;
  const wordFont = `400 ${wordPx * DPR}px "${C.fonts.word.family}"`;
  const pad = 24; // px of empty border around each word texture (at 1x)
  const words = (() => {
    const m = document.createElement("canvas").getContext("2d");
    m.font = wordFont;
    // Shared ascent/descent so both words share a baseline and their planes the same height.
    const both = m.measureText(C.words.join(" "));
    const asc = both.actualBoundingBoxAscent / DPR;
    const desc = both.actualBoundingBoxDescent / DPR;
    return C.words.map((text) => {
      const mt = m.measureText(text);
      const left = mt.actualBoundingBoxLeft / DPR;
      const inkW = (mt.actualBoundingBoxLeft + mt.actualBoundingBoxRight) / DPR;
      const w = inkW + pad * 2;
      const h = asc + desc + pad * 2;
      const cv = Object.assign(document.createElement("canvas"), { width: Math.ceil(w * DPR), height: Math.ceil(h * DPR) });
      const ctx = cv.getContext("2d");
      ctx.font = wordFont;
      ctx.fillStyle = C.colors.word;
      ctx.textBaseline = "alphabetic";
      ctx.fillText(text, (pad + left) * DPR, (pad + asc) * DPR);
      const mesh = texturePlane(makeCanvasTexture(cv), 3);
      return { mesh, inkW, inkH: asc + desc, w, h };
    });
  })();
  const [A, B] = words;

  // Final (corner) positions of each word's ink box centre, at scale 1.
  const edge = C.design.edge * u;
  const finalA = { x: edge + A.inkW / 2, y: edge + A.inkH / 2 };
  const finalB = { x: W - edge - B.inkW / 2, y: H - edge - B.inkH / 2 };
  // Centred line: both words side by side, scaled down a little, vertically centred.
  const gap = C.design.wordGap * W;
  const s0 = Math.min(C.wordScaleFrom, (C.design.lineMaxShare * W - gap) / (A.inkW + B.inkW));
  const lineW = s0 * (A.inkW + B.inkW) + gap;
  const lineX = (W - lineW) / 2;
  const centreA = { x: lineX + (s0 * A.inkW) / 2, y: H / 2 };
  const centreB = { x: lineX + s0 * A.inkW + gap + (s0 * B.inkW) / 2, y: H / 2 };
  const sweepRange = [lineX, lineX + lineW];

  const ui = [navMesh, copyMesh];
  const T = (step) => T0 + step.start;
  const introEnd = T0 + Math.max(tl.split.start + tl.split.duration, tl.aperture.start + tl.aperture.duration, tl.ui.start + tl.ui.duration + tl.ui.stagger);
  const duration = introEnd + tl.hold;

  /** Put every object where it belongs at time t and draw the frame. */
  function renderFrame(t) {
    const covering = progress(t, leadIn, shroudIn || 1e-6, "power2.inOut"); // 0 during lead-in, 1 once covered
    const intro = t >= T0; // the intro proper has started (words on the centred line)

    // Camera push-in while the aperture opens (at its final position during the lead-in).
    const ap = progress(t, T(tl.aperture), tl.aperture.duration, tl.aperture.ease);
    const camZ = intro ? lerp(C.camera.z, camFinal, ap) : camFinal;
    camera.position.set(0, 0, camZ);
    camera.lookAt(0, 0, 0);

    // Hero backdrop settles as it is revealed.
    const heroS = intro ? lerp(C.heroScaleFrom, 1, progress(t, T(tl.aperture), tl.aperture.duration + 0.6, "power3.out")) : 1;
    hero.scale.set(heroBase.x * heroS, heroBase.y * heroS, 1);

    // Shroud + aperture: p is the website's inset percentage, 0.5 (closed) -> 0 (open).
    const p = intro ? 0.5 * (1 - ap) : 0.5;
    const sh = shroud.material.uniforms;
    sh.uOpacity.value = intro ? 1 : covering;
    sh.uHalf.value.set(W * (0.5 - p), H * (0.5 - p));
    sh.uRadius.value = Math.min(p * 100 * C.design.radiusPerPercent * u, H * (0.5 - p), W * (0.5 - p));

    // Words.
    const sweep = progress(t, T(tl.sweep), tl.sweep.duration, tl.sweep.ease);
    const pairs = [
      [A, centreA, finalA],
      [B, centreB, finalB],
    ];
    for (const [word, from, to] of pairs) {
      let x = to.x, y = to.y, s = 1;
      if (intro) {
        if (motion === "site") {
          // Straight slide to the edges, then straight up / down (x and y never move together).
          const half = tl.split.duration / 2;
          const qx = progress(t, T(tl.split), half, "power2.inOut");
          const qy = progress(t, T(tl.split) + half, half, "power2.inOut");
          x = lerp(from.x, to.x, qx);
          y = lerp(from.y, to.y, qy);
          s = lerp(s0, 1, qy);
        } else {
          // One tween for x, y and scale: a straight line from the centre to the corner.
          const q = progress(t, T(tl.split), tl.split.duration, tl.split.ease);
          x = lerp(from.x, to.x, q);
          y = lerp(from.y, to.y, q);
          s = lerp(s0, 1, q);
        }
      }
      placePx(word.mesh, x, y, word.w * s, word.h * s, C.depth.words);
      const wu = word.mesh.material.uniforms;
      wu.uOpacity.value = intro ? 1 : 1 - covering;
      // The sweep mask lives on the centred line; once fully revealed it is switched off so the
      // words are never clipped after they leave that line.
      const sweeping = intro && sweep < 1;
      wu.uSweep.value = sweeping ? sweep : 1;
      wu.uSweepRange.value.set(...(sweeping ? sweepRange : [0, W]));
      wu.uFeather.value = sweeping ? C.sweepFeather * u : 0.001;
    }

    // Hero UI: fades out with the cover, rises back in at the end.
    ui.forEach((mesh, i) => {
      const d = mesh.userData;
      const q = intro ? progress(t, T(tl.ui) + i * tl.ui.stagger, tl.ui.duration, tl.ui.ease) : 1 - covering;
      placePx(mesh, d.cx, d.cy + (1 - q) * tl.ui.rise * u * (intro ? 1 : 0), d.w, d.h, C.depth.ui);
      mesh.material.uniforms.uOpacity.value = q;
    });

    renderer.render(scene, camera);
  }

  return { canvas: renderer.domElement, renderFrame, duration, T0, scene };
}
