// eSewa's public UAT (testing) values, printed in its developer docs. Never put a live key here.
export const ESEWA_TEST = { productCode: "EPAYTEST", key: "8gBm/:&EnhH.1/q" };

/** HMAC-SHA256 as Base64, with the browser's Web Crypto. */
export async function sign(message: string, key: string) {
  const enc = new TextEncoder();
  const k = await crypto.subtle.importKey("raw", enc.encode(key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = new Uint8Array(await crypto.subtle.sign("HMAC", k, enc.encode(message)));
  return btoa(String.fromCharCode(...mac));
}

export const requestMessage = (total: string, uuid: string, code: string) =>
  `total_amount=${total},transaction_uuid=${uuid},product_code=${code}`;

export type Decoded = { ok: true; body: Record<string, unknown>; message: string } | { ok: false; error: string };

/** Decode the `data` value eSewa adds to the success URL (or the whole URL) and rebuild the signed message. */
export function decodeResponse(input: string): Decoded {
  let data = input.trim();
  const inUrl = data.match(/[?&]data=([^&#\s]+)/);
  try {
    if (inUrl) data = decodeURIComponent(inUrl[1]);
    const bytes = Uint8Array.from(atob(data.replace(/-/g, "+").replace(/_/g, "/").replace(/\s/g, "")), (c) => c.charCodeAt(0));
    const body: unknown = JSON.parse(new TextDecoder().decode(bytes));
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error("not an object");
    const rec = body as Record<string, unknown>;
    const names = rec.signed_field_names;
    if (typeof names !== "string" || typeof rec.signature !== "string") {
      return { ok: false, error: "This decodes, but signed_field_names or signature is missing, so it can't be checked." };
    }
    return { ok: true, body: rec, message: names.split(",").map((k) => `${k}=${rec[k]}`).join(",") };
  } catch {
    return { ok: false, error: "This isn't a valid eSewa response. Paste the data value from the success URL, or the whole URL." };
  }
}
