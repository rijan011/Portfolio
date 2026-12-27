import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { tools } from "@/content/tools";
import { buildMetadata } from "@/lib/seo";
import { ToolPage } from "@/components/tools/ToolPage";
import { ReviewCardMaker } from "@/components/tools/ReviewCardMaker";

const tool = tools.reviewCard;

export const metadata: Metadata = buildMetadata({ title: tool.metaTitle, description: tool.description, path: tool.path, absolute: true });

const faqs = [
  {
    q: "How do I get my Google review link?",
    a: "On a computer, open your Google Business Profile and select Read reviews, then Get more reviews. Select Copy to copy the link. You must be signed in to the Google account that manages the business.",
  },
  {
    q: "Is this Google review QR code free?",
    a: "Yes. The card has no watermark and you don't need an account. The QR code holds your own link, so it doesn't pass through my website and there is no subscription to keep it working.",
  },
  {
    q: "Can I offer a discount for a Google review?",
    a: "No. Google doesn't allow payment, discounts or free goods in exchange for a review. You also can't ask only happy customers. Ask everyone the same way and let them write what they want.",
  },
  {
    q: "Can customers review my business without a Gmail address?",
    a: "They need a Google Account, but it doesn't have to be a Gmail address. An account made with another email address works too.",
  },
  {
    q: "What size is the review card?",
    a: "The card is A6, 105 by 148 mm, which is a quarter of an A4 page. The PNG is 300 dpi, so it prints sharply at that size on a home printer or at a print shop.",
  },
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      intro={[
        "Paste your Google review link and get a QR code card for your counter, tables or reception. Customers scan it with their phone and write a review. The wording can be in Nepali, English or both.",
      ]}
      sections={[
        {
          heading: "Where to find your review link",
          body: (
            <>
              <ol>
                <li>Use a computer and sign in to the Google account that manages your business.</li>
                <li>Search Google for your business name to open your Business Profile.</li>
                <li>
                  Select <strong>Read reviews</strong>, then <strong>Get more reviews</strong>.
                </li>
                <li>
                  Select <strong>Copy</strong> and paste the link into the form above.
                </li>
              </ol>
              <p>
                Google describes the same steps on its <a href="https://support.google.com/business/answer/16816815">help page about review links</a>. It also gives you a
                plain QR code there. This tool adds your business name and Nepali wording around it.
              </p>
            </>
          ),
        },
        {
          heading: "Where to put the card",
          body: (
            <>
              <p>Put it where people wait with a phone in their hand.</p>
              <ul>
                <li>Restaurant or cafe: on the table or with the bill.</li>
                <li>Hotel: at reception and in the room.</li>
                <li>Shop: beside the eSewa or Fonepay QR code, but clearly apart, so nobody scans the wrong one.</li>
                <li>Clinic or salon: at the front desk.</li>
              </ul>
              <p>
                Running a restaurant? The Amar Tech guide to <a href={`${site.company.url}/guides/restaurant-pos-setup`}>setting up a restaurant POS</a> covers tables, kitchen tickets and
                bills.
              </p>
              <p>Let the card do the asking. Google&apos;s rules say you shouldn&apos;t press customers to write a review while they are still on your premises.</p>
            </>
          ),
        },
        {
          heading: "Google's rules on asking for reviews",
          body: (
            <>
              <p>You can ask for honest reviews. You can&apos;t pay for them, give a discount for them, or ask only the customers you expect to be pleased. That is why the card says &quot;Tell us how we did&quot; and not &quot;Give us 5 stars&quot;.</p>
              <p>
                The full list is in <a href="https://support.google.com/contributionpolicy/answer/7400114">Google&apos;s review policy</a>. Reviews are one part of showing up on
                the map. My <Link href="/services/local-seo">local SEO service</Link> covers the rest of the profile. This page is not made by or connected to Google.
              </p>
            </>
          ),
        },
      ]}
      faqs={faqs}
      related={["local-seo", "web-development"]}
      cta="Want your business to show up on Google Maps? I can help."
    >
      <ReviewCardMaker />
    </ToolPage>
  );
}
