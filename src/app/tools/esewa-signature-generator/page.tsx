import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { tools } from "@/content/tools";
import { buildMetadata } from "@/lib/seo";
import { ToolPage } from "@/components/tools/ToolPage";
import { EsewaTester } from "@/components/tools/EsewaTester";

const tool = tools.esewa;

export const metadata: Metadata = buildMetadata({ title: tool.metaTitle, description: tool.description, path: tool.path, absolute: true });

const faqs = [
  {
    q: "How is the eSewa ePay v2 signature made?",
    a: "Join total_amount, transaction_uuid and product_code as key=value pairs with commas, in that order and with no spaces. Hash that text with HMAC SHA256 and your secret key, then encode the result as Base64.",
  },
  {
    q: "Why is my eSewa signature invalid?",
    a: "Usually the signed text differs from the form. Check the field order, extra spaces, and the amount format, because 100 and 100.0 give different signatures. Then check that the output is Base64, not hex, and that the key matches the environment.",
  },
  {
    q: "Can I use my live eSewa secret key here?",
    a: "No. This tool only uses the public test key from eSewa's developer docs. A live key belongs in your server's environment variables and should never be pasted into any website.",
  },
  {
    q: "What is the eSewa test product code?",
    a: "The product code for testing is EPAYTEST. eSewa publishes it with a shared secret key for its UAT environment. You get your own code and key from eSewa when you go live.",
  },
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      intro={[
        "Enter an amount and a transaction ID to get the exact message and signature eSewa ePay v2 expects in testing. Paste the output of your own code to see if it matches.",
        "The tool runs in your browser and only uses eSewa's public test key.",
      ]}
      sections={[
        {
          heading: "Why eSewa signatures fail",
          body: (
            <>
              <p>eSewa builds the same message on its side and compares the result. One different character changes the whole signature.</p>
              <ul>
                <li>The fields are in a different order from signed_field_names.</li>
                <li>There is a space after a comma.</li>
                <li>The code signs 100 but the form sends 100.0.</li>
                <li>The hash is sent as hex. eSewa expects Base64.</li>
                <li>The test key was copied with an extra semicolon. eSewa&apos;s docs have shown it as <code>8gBm/:&amp;EnhH.1;/q</code>, but only <code>8gBm/:&amp;EnhH.1/q</code> gives the signatures printed in the same docs.</li>
                <li>The test key is used with the live URL, or the other way round.</li>
              </ul>
            </>
          ),
        },
        {
          heading: "The same signature in Node.js",
          body: (
            <>
              <p>Sign on the server, so the key never reaches the browser:</p>
              <pre>
                <code>{`import { createHmac } from "node:crypto";

const message =
  \`total_amount=\${total},transaction_uuid=\${uuid},product_code=\${code}\`;

const signature = createHmac("sha256", process.env.ESEWA_SECRET_KEY)
  .update(message)
  .digest("base64");`}</code>
              </pre>
              <p>
                The full flow, with the status check and Khalti, is in my guide to{" "}
                <Link href="/blog/esewa-khalti-integration-nextjs">eSewa and Khalti integration in Next.js</Link>. You need your own account to go live: here is <a href={`${site.company.url}/guides/esewa-khalti-merchant-account`}>how to open an eSewa or Khalti merchant account</a>. The official reference is the{" "}
                <a href="https://developer.esewa.com.np/pages/Epay">eSewa ePay documentation</a>. This page is not made by or connected to eSewa.
              </p>
            </>
          ),
        },
      ]}
      faqs={faqs}
      related={["ecommerce-development", "nextjs-development"]}
      cta="Payments still failing? Send me the error and I'll take a look."
    >
      <EsewaTester />
    </ToolPage>
  );
}
