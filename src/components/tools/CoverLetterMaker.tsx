"use client";

import { useId, useState } from "react";
import { track } from "@/components/analytics/Analytics";
import { checkComNpName } from "@/lib/comNp";
import { Choice, button, buttonQuiet, field, hint, label } from "./fields";

type Who = "person" | "org";

const personDocs = ["citizenship certificate", "passport", "driving license", "voter's card", "Non-Resident Nepali ID card"];
const orgDocs = ["company registration certificate", "firm registration certificate", "organization registration certificate", "PAN registration certificate"];

const initial = { applicant: "", org: "", role: "", address: "", phone: "", email: "", domain: "", ns1: "", ns2: "" };
type Values = typeof initial;

/** The letter as plain paragraphs, used for the preview, copying and printing. */
function letter(who: Who, v: Values, doc: string, domain: string, date: string): string[] {
  const or = (s: string, blank: string) => s.trim() || `[${blank}]`;
  const name = or(v.applicant, "your name");
  const org = or(v.org, "organization name");
  const full = `${domain || "[domain]"}.com.np`;
  const servers = [v.ns1, v.ns2].map((s) => s.trim()).filter(Boolean);
  return [
    `Date: ${date || "[date]"}`,
    "To,\nThe Hostmaster\nMercantile Communication Pvt. Ltd.\nDurbar Marg, Kathmandu, Nepal",
    `Subject: Request to register the domain ${full}`,
    "Dear Sir/Madam,",
    who === "person"
      ? `I, ${name}, a resident of ${or(v.address, "address")}, would like to register the domain name ${full} for my personal website. The name is based on my own name, as shown on my ${doc}. A copy is attached.`
      : `${org}, located at ${or(v.address, "address")}, would like to register the domain name ${full} for its official website. The name is based on the name of our organization, as shown on our ${doc}. A copy is attached.`,
    ...(servers.length ? [`Name servers:\n${servers.join("\n")}`] : []),
    `I confirm that the information given is correct. I request you to approve this registration.`,
    "Yours faithfully,",
    [
      "\n\n______________________",
      name,
      ...(who === "org" ? [or(v.role, "position"), org] : []),
      `Phone: ${or(v.phone, "phone")}`,
      `Email: ${or(v.email, "email")}`,
      ...(who === "org" ? ["(Organization stamp)"] : []),
    ].join("\n"),
  ];
}

export function CoverLetterMaker() {
  const id = useId();
  const [who, setWho] = useState<Who>("person");
  const [v, setV] = useState<Values>(initial);
  const [doc, setDoc] = useState({ person: personDocs[0], org: orgDocs[0] });
  const [date, setDate] = useState("");
  const [copied, setCopied] = useState(false);

  const { name: domain, problems } = checkComNpName(v.domain);
  const badServer = [v.ns1, v.ns2].some((s) => /^[\d.]+$/.test(s.trim()) && s.trim());
  const required: (keyof Values)[] = who === "org" ? ["applicant", "org", "role", "address", "phone", "email"] : ["applicant", "address", "phone", "email"];
  const ready = !!domain && !!date && !problems.length && !badServer && required.every((k) => v[k].trim());
  const parts = letter(who, v, doc[who], domain, date);

  const input = (key: keyof Values, text: string, extra: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label htmlFor={`${id}-${key}`} className={label}>
        {text}
      </label>
      <input
        id={`${id}-${key}`}
        value={v[key]}
        onChange={(e) => {
          setCopied(false);
          setV({ ...v, [key]: e.target.value });
        }}
        maxLength={120}
        className={field}
        {...extra}
      />
    </div>
  );

  async function copy() {
    try {
      await navigator.clipboard.writeText(parts.join("\n\n"));
      setCopied(true);
      track("tool_com_np_letter", { action: "copy", who });
    } catch {
      setCopied(false);
    }
  }

  function print() {
    const frame = document.createElement("iframe");
    frame.setAttribute("aria-hidden", "true");
    frame.style.cssText = "position:fixed;width:0;height:0;border:0";
    document.body.append(frame);
    const w = frame.contentWindow;
    if (!w) return;
    const d = w.document;
    d.title = `Cover letter ${domain}.com.np`;
    const style = d.createElement("style");
    // Organisations print on their own letterhead, so the top of the page stays empty.
    style.textContent = `@page{size:A4;margin:${who === "org" ? "55mm" : "25mm"} 25mm 20mm}body{margin:0;font:12pt/1.5 Georgia,"Times New Roman",serif;color:#000}p{margin:0 0 1em;white-space:pre-line}`;
    d.head.append(style);
    for (const text of parts) {
      const p = d.createElement("p");
      p.textContent = text;
      d.body.append(p);
    }
    w.addEventListener("afterprint", () => frame.remove());
    w.focus();
    w.print();
    track("tool_com_np_letter", { action: "print", who });
  }

  return (
    <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
      <form className="min-w-0 space-y-6" onSubmit={(e) => e.preventDefault()}>
        <Choice
          legend="Who is the domain for?"
          name={`${id}-who`}
          value={who}
          onChange={setWho}
          options={[
            { v: "person", label: "Myself" },
            { v: "org", label: "A company or organization" },
          ]}
        />
        <div>
          <label htmlFor={`${id}-domain`} className={label}>
            Domain name
          </label>
          <div className="flex items-end gap-2">
            <input
              id={`${id}-domain`}
              value={v.domain}
              onChange={(e) => setV({ ...v, domain: e.target.value })}
              autoCapitalize="none"
              autoComplete="off"
              spellCheck={false}
              maxLength={90}
              aria-invalid={problems.length > 0}
              aria-describedby={`${id}-domain-h`}
              className={field}
            />
            <span className="pb-3">.com.np</span>
          </div>
          <p id={`${id}-domain-h`} role="status" className={hint}>
            {problems.length
              ? problems.join(" ")
              : who === "person"
                ? "It must match the name on your ID. A surname alone is rejected."
                : "It must be based on the name in your registration document."}
          </p>
        </div>
        {who === "org" && input("org", "Organization name", { autoComplete: "organization" })}
        {input("applicant", who === "org" ? "Name of the person signing" : "Your full name", { autoComplete: "name" })}
        {who === "org" && input("role", "Their position", { autoComplete: "organization-title" })}
        {input("address", "Address", { autoComplete: "street-address" })}
        <div className="grid gap-6 sm:grid-cols-2">
          {input("phone", "Phone", { type: "tel", autoComplete: "tel" })}
          {input("email", "Email", { type: "email", autoComplete: "email" })}
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor={`${id}-doc`} className={label}>
              Document you will attach
            </label>
            <select id={`${id}-doc`} value={doc[who]} onChange={(e) => setDoc({ ...doc, [who]: e.target.value })} className={field}>
              {(who === "org" ? orgDocs : personDocs).map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor={`${id}-date`} className={label}>
              Date on the letter
            </label>
            <input id={`${id}-date`} type="date" value={date} onChange={(e) => setDate(e.target.value)} className={field} />
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {input("ns1", "Name server 1 (optional)", { autoCapitalize: "none", spellCheck: false })}
          {input("ns2", "Name server 2 (optional)", { autoCapitalize: "none", spellCheck: false })}
        </div>
        <p className={hint}>{badServer ? "Name servers must be names such as ns1.example.com, not IP addresses." : "Your hosting company gives you these. Nothing you type here is sent or saved."}</p>
      </form>

      <div className="min-w-0 self-start">
        <div className="rounded-lg border border-line bg-white p-6 font-serif text-[0.9375rem] leading-relaxed text-black sm:p-10" data-testid="letter">
          {parts.map((p, i) => (
            <p key={i} className="mb-4 break-words whitespace-pre-line">
              {p}
            </p>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" className={button} disabled={!ready} onClick={print}>
            Print letter
          </button>
          <button type="button" className={buttonQuiet} disabled={!ready} onClick={copy}>
            {copied ? "Copied" : "Copy text"}
          </button>
        </div>
        <p className={hint}>
          {!ready
            ? "Fill in every field to print the letter. Name servers are optional."
            : who === "org"
              ? "Print it on your letterhead, then sign and stamp it."
              : "Print it, sign it, then take a clear photo to upload."}
        </p>
      </div>
    </div>
  );
}
