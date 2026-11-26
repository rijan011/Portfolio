import { createScene } from "./scene.js";
import { BufferTarget, CanvasSource, Mp4OutputFormat, Output, QUALITY_VERY_HIGH, getFirstEncodableVideoCodec } from "mediabunny";

const q = new URLSearchParams(location.search);
const opts = {
  width: Number(q.get("width") ?? 1920),
  height: Number(q.get("height") ?? 1080),
  motion: q.get("motion") ?? undefined,
  leadIn: q.has("leadIn") ? Number(q.get("leadIn")) : undefined,
};

const scene = await createScene(opts);
window.__scene = scene;
document.body.append(scene.canvas);

/** Frame count for a given fps (the last frame lands on the end of the video). */
const frameCount = (fps) => Math.round(scene.duration * fps);

window.renderer = {
  duration: scene.duration,
  frameCount,

  /** Render frame i and return it as a PNG data URL. */
  frame(i, fps) {
    scene.renderFrame(i / fps);
    return scene.canvas.toDataURL("image/png");
  },

  /**
   * Render every frame and encode an MP4 in the page (WebCodecs via Mediabunny).
   * Each frame is stamped with its exact time, so the file is frame-accurate.
   * Returns { codec, bytes } with the file as base64 chunks.
   */
  async mp4(fps, onProgress) {
    const codec = await getFirstEncodableVideoCodec(["avc", "vp9", "av1"], { width: opts.width, height: opts.height });
    if (!codec) throw new Error("This browser cannot encode H.264, VP9 or AV1. Use --format png instead.");
    const output = new Output({ format: new Mp4OutputFormat({ fastStart: "in-memory" }), target: new BufferTarget() });
    const source = new CanvasSource(scene.canvas, { codec, bitrate: QUALITY_VERY_HIGH, keyFrameInterval: 1 });
    output.addVideoTrack(source, { frameRate: fps });
    await output.start();
    const n = frameCount(fps);
    for (let i = 0; i < n; i++) {
      scene.renderFrame(i / fps);
      await source.add(i / fps, 1 / fps);
      if (onProgress && i % fps === 0) await window[onProgress](i, n);
    }
    await output.finalize();
    // Hand the file back in base64 chunks (large strings over the DevTools protocol are slow).
    const bytes = new Uint8Array(output.target.buffer);
    const chunks = [];
    for (let i = 0; i < bytes.length; i += 1 << 20) {
      let bin = "";
      const part = bytes.subarray(i, i + (1 << 20));
      for (let j = 0; j < part.length; j += 0x8000) bin += String.fromCharCode(...part.subarray(j, j + 0x8000));
      chunks.push(btoa(bin));
    }
    return { codec, chunks };
  },
};

// Real-time preview: ?play loops the animation (timing from the wall clock; export never uses this).
if (q.has("play")) {
  const start = performance.now();
  const tick = () => {
    scene.renderFrame(((performance.now() - start) / 1000) % scene.duration);
    requestAnimationFrame(tick);
  };
  tick();
} else {
  scene.renderFrame(0);
}
window.rendererReady = true;
