type NetInfo = { saveData?: boolean; effectiveType?: string };

/**
 * True when the visitor asked to save data, or the browser measures the connection as
 * 2G/3G speed (Chrome, Edge, Samsung Internet and most Android browsers report this).
 * Safari and Firefox don't expose it, so they always get the normal experience.
 * Used to skip the hero video and autoplaying previews on slow mobile data.
 */
export function isSlowConnection(): boolean {
  if (typeof navigator === "undefined") return false;
  const c = (navigator as Navigator & { connection?: NetInfo }).connection;
  if (!c) return false;
  return c.saveData === true || /(^|-)2g$|^3g$/.test(c.effectiveType ?? "");
}

/** Same test as an inline string, for the script that runs before first paint. */
export const slowConnectionJs = `(function(c){return !!c&&(c.saveData===true||/(^|-)2g$|^3g$/.test(c.effectiveType||''))})(navigator.connection)`;
