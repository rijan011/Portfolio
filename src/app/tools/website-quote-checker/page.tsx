import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { tools } from "@/content/tools";
import { buildMetadata } from "@/lib/seo";
import { ToolPage } from "@/components/tools/ToolPage";
import { QuoteChecker } from "@/components/tools/QuoteChecker";

const tool = tools.quoteChecker;

export const metadata: Metadata = buildMetadata({ title: tool.metaTitle, description: tool.description, path: tool.path, absolute: true });

const faqs = [
  {
    q: "What should a website quotation include?",
    a: "A website quotation should list the pages and features, one total price, the payment stages, the delivery date, yearly domain and hosting costs, and the length of free support. It should also say that the domain, hosting and website files belong to you.",
  },
  {
    q: "How much advance should I pay a web developer in Nepal?",
    a: "There is no fixed rule. Whatever share you agree on, split the price into stages and keep the last part until the site is live and you have every login. Avoid paying the full amount before work starts.",
  },
  {
    q: "Should the domain be in my name or the developer's name?",
    a: "Yours. Ask for the domain to be registered with your name, your email and your documents. If it is in the developer's name, you may need their help to renew it or move it later.",
  },
  {
    q: "Is the cheapest website quote always a bad choice?",
    a: "No. A low price can be fair for a small site. Compare what each quote includes first, then the yearly costs. A cheap site with a high renewal fee can cost more by the second or third year.",
  },
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      intro={[
        "A good website quotation says what you get, what you own and what you pay every year. Tick each point your quote covers, and this checker lists the questions still to ask.",
      ]}
      sections={[
        {
          heading: "How to compare two website quotes",
          body: (
            <>
              <p>Run each quote through the checker, then compare the missing points before you compare the prices. Two quotes for the same amount can be for very different work.</p>
              <p>
                Next, add the yearly costs for three years to each total. That is the real price. For typical figures, see the{" "}
                <Link href="/blog/website-cost-in-nepal">website cost guide for Nepal</Link>, or get a number in a minute from the{" "}
                <Link href={tools.cost.path}>website cost calculator</Link>.
              </p>
              <p>If a developer won&apos;t answer the ownership questions in writing, I would choose someone else, whatever the price.</p>
            </>
          ),
        },
        {
          heading: "After you accept the quote",
          body: (
            <>
              <p>Put the answers into a short written agreement with both names, the date and the payment stages. A clear email that both sides confirm is far better than a phone call.</p>
              <p>
                Still choosing between people? My <Link href="/blog/how-to-choose-best-web-developer-nepal">10-point checklist for choosing a web developer</Link> covers how to check past work.
              </p>
              <p>
                If the site will take orders, you also have to <a href={`${site.company.url}/guides/register-online-business-nepal`}>register the online business</a> with the Department of Commerce.
              </p>
            </>
          ),
        },
      ]}
      faqs={faqs}
      related={["web-development", "ecommerce-development"]}
      cta="Want a second quote? Send me your list of pages."
    >
      <QuoteChecker />
    </ToolPage>
  );
}
