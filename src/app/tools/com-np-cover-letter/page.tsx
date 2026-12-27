import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { tools } from "@/content/tools";
import { buildMetadata } from "@/lib/seo";
import { ToolPage } from "@/components/tools/ToolPage";
import { CoverLetterMaker } from "@/components/tools/CoverLetterMaker";

const tool = tools.comNp;

export const metadata: Metadata = buildMetadata({ title: tool.metaTitle, description: tool.description, path: tool.path, absolute: true });

const faqs = [
  {
    q: "Is a cover letter required for a .com.np domain?",
    a: "For an organization, yes. The registry asks for a request letter on official letterhead with a stamp and an authorized signature. For a person, its document list doesn't mention a letter, but several Nepali hosting companies advise adding one.",
  },
  {
    q: "Is a .com.np domain free?",
    a: "Yes. The registry says registration and changes under .np are free of cost, and .com.np domains do not expire. You may be asked to verify your details again from time to time.",
  },
  {
    q: "Which documents do I need for a .com.np domain?",
    a: "A person needs one ID, such as a citizenship certificate, passport, driving license or voter's card. A company needs its registration certificate and the request letter. Keep the PAN or VAT document ready too, because one registry page asks for it.",
  },
  {
    q: "What file type does register.com.np accept?",
    a: "The registry lists JPG, PNG, JPEG, GIF and SVG files of up to 800 KB. PDF is not on its list, so upload a clear photo or scan as an image.",
  },
  {
    q: "How long does .com.np approval take?",
    a: "The registry's FAQ says 3 to 4 business days or more. A missing letter or a name that doesn't match your document can lead to a rejection, and then you have to apply again.",
  },
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      intro={[
        "Fill in the form to get a ready cover letter for a free .com.np domain, for yourself or for a company. Print it, sign it and upload it with your document at register.com.np.",
      ]}
      sections={[
        {
          heading: "What the registry checks",
          body: (
            <>
              <p>The domain has to match the applicant. The registry, run by Mercantile, lists these among its rules and reasons for rejection:</p>
              <ul>
                <li>A personal domain must match the name on your ID. A surname or caste name alone is not accepted.</li>
                <li>A company domain must be based on the name in its registration document.</li>
                <li>A company&apos;s letter needs letterhead, a stamp and an authorized signature.</li>
                <li>Name servers must be names, not IP addresses.</li>
              </ul>
              <p>
                Read the current <a href="https://register.com.np/rejection-cause">rejection reasons</a> and{" "}
                <a href="https://register.com.np/how-to-register-np-domain">document list</a> before you apply. I checked both on 27 December 2026.
              </p>
            </>
          ),
        },
        {
          heading: "How to use the letter",
          body: (
            <>
              <ol>
                <li>Print the letter. For a company, use your letterhead. The top of the page is left empty for it.</li>
                <li>Sign it, and add the stamp if it is for a company.</li>
                <li>Take a clear, straight photo and save it as a JPG under 800 KB.</li>
                <li>Upload it with your ID or registration certificate at register.com.np.</li>
              </ol>
              <p>
                The registry doesn&apos;t publish an official letter format. This one follows the samples that Nepali hosting companies share. For the
                full process, see the Amar Tech guide to <a href={`${site.company.url}/guides/com-np-domain-registration`}>registering a .com.np domain</a>.
              </p>
              <p>
                Next you need hosting and a site. The <Link href="/blog/website-cost-in-nepal">website cost guide</Link> shows what both cost in Nepal.
              </p>
            </>
          ),
        },
      ]}
      faqs={faqs}
      related={["web-development", "local-seo"]}
      cta="Got your domain? I can build the website for it."
    >
      <CoverLetterMaker />
    </ToolPage>
  );
}
