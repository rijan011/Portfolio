"use client";

import { useEffect, useId, useState } from "react";
import { ESEWA_TEST, decodeResponse, requestMessage, sign } from "@/lib/esewa";
import { field, hint, label } from "./fields";

const code = "mt-2 block rounded-lg border border-line bg-surface/50 p-4 font-mono text-sm break-all";

/** Signature of `message` with eSewa's public test key ("" while it is being worked out). */
function useSignature(message: string) {
  const [result, setResult] = useState({ message: "", signature: "" });
  useEffect(() => {
    let live = true;
    if (message) sign(message, ESEWA_TEST.key).then((signature) => live && setResult({ message, signature }));
    return () => {
      live = false;
    };
  }, [message]);
  return result.message === message ? result.signature : "";
}

export function EsewaTester() {
  const id = useId();
  const [total, setTotal] = useState("110");
  const [uuid, setUuid] = useState("order-1001");
  const [mine, setMine] = useState("");
  const [response, setResponse] = useState("");

  const message = requestMessage(total, uuid, ESEWA_TEST.productCode);
  const signature = useSignature(message);
  const decoded = response.trim() ? decodeResponse(response) : null;
  const expected = useSignature(decoded?.ok ? decoded.message : "");

  const uuidBad = !/^[A-Za-z0-9-]+$/.test(uuid);
  const totalBad = !/^\d+(\.\d+)?$/.test(total);
  const match = mine.trim() === signature;

  return (
    <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
      <section aria-labelledby={`${id}-a`} className="min-w-0 space-y-6">
        <h2 id={`${id}-a`} className="text-h3 font-normal">
          Sign a payment request
        </h2>
        <div>
          <label htmlFor={`${id}-total`} className={label}>
            total_amount
          </label>
          <input id={`${id}-total`} value={total} onChange={(e) => setTotal(e.target.value)} inputMode="decimal" autoComplete="off" aria-invalid={totalBad} aria-describedby={`${id}-total-h`} className={field} />
          <p id={`${id}-total-h`} className={hint}>
            {totalBad ? "Use digits only, without commas or NPR." : "Type it exactly as your form sends it: 110 and 110.0 give different signatures."}
          </p>
        </div>
        <div>
          <label htmlFor={`${id}-uuid`} className={label}>
            transaction_uuid
          </label>
          <input id={`${id}-uuid`} value={uuid} onChange={(e) => setUuid(e.target.value)} autoComplete="off" spellCheck={false} aria-invalid={uuidBad} aria-describedby={`${id}-uuid-h`} className={field} />
          <p id={`${id}-uuid-h`} className={hint}>
            {uuidBad ? "eSewa accepts letters, numbers and hyphens only." : "Must be new for every payment attempt."}
          </p>
        </div>
        <div>
          <p className={label}>Message that gets signed</p>
          <code className={code}>{message}</code>
        </div>
        <div aria-live="polite">
          <p className={label}>Signature with the test key</p>
          <code className={code} data-testid="signature">
            {totalBad || uuidBad ? "Fix the fields above first" : signature || "Working…"}
          </code>
        </div>
        <div>
          <label htmlFor={`${id}-mine`} className={label}>
            Signature from your code
          </label>
          <input id={`${id}-mine`} value={mine} onChange={(e) => setMine(e.target.value)} autoComplete="off" spellCheck={false} aria-describedby={`${id}-mine-h`} className={field} />
          <p id={`${id}-mine-h`} role="status" className={hint}>
            {!mine.trim() && "Paste it here to compare."}
            {mine.trim() && match && "They match. Your signing code is correct."}
            {mine.trim() && !match && /^[0-9a-f]{64}$/i.test(mine.trim()) && "Yours is in hex. eSewa needs the same hash as Base64."}
            {mine.trim() && !match && !/^[0-9a-f]{64}$/i.test(mine.trim()) && "They don't match. Compare your message with the one above, character by character, then check the key."}
          </p>
        </div>
      </section>

      <section aria-labelledby={`${id}-b`} className="min-w-0 space-y-6">
        <h2 id={`${id}-b`} className="text-h3 font-normal">
          Check a success response
        </h2>
        <div>
          <label htmlFor={`${id}-res`} className={label}>
            The data value, or the whole success URL
          </label>
          <textarea id={`${id}-res`} rows={5} value={response} onChange={(e) => setResponse(e.target.value)} spellCheck={false} aria-describedby={`${id}-res-h`} className={`${field} font-mono text-sm`} />
          <p id={`${id}-res-h`} className={hint}>
            Use responses from the test environment. Nothing you paste leaves your browser.
          </p>
        </div>
        <div aria-live="polite" className="space-y-6">
          {decoded && !decoded.ok && <p>{decoded.error}</p>}
          {decoded?.ok && (
            <>
              <p className="text-lg" data-testid="verdict">
                {!expected ? "Checking…" : expected === decoded.body.signature ? "The signature is valid for the test key." : "The signature is not valid for the test key."}
              </p>
              <dl className="border-t border-line">
                {Object.entries(decoded.body).map(([k, v]) => (
                  <div key={k} className="grid gap-1 border-b border-line py-3 sm:grid-cols-[12rem_1fr]">
                    <dt className="text-sm text-fg-faint">{k}</dt>
                    <dd className="font-mono text-sm break-all">{String(v)}</dd>
                  </div>
                ))}
              </dl>
              <p className="text-fg-dim">A valid signature is only the first check. Call the status API before you mark the order as paid.</p>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
