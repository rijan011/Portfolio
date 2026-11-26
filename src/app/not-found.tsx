import Link from "next/link";
import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <section className="flex min-h-dvh flex-col justify-center px-4 pt-32 pb-16 sm:px-8">
      <div className="mx-auto w-full max-w-7xl">
        <p className="font-numeral text-[clamp(6rem,20vw,14rem)] leading-none text-terra">404</p>
        <h1 className="mt-6 max-w-3xl text-h1 font-light tracking-[-0.03em]">This page doesn&apos;t exist, or it moved.</h1>
        <p className="mt-6 max-w-xl text-lead text-fg-dim">
          If you followed a link from the old site, the content now lives in{" "}
          <Link href="/services" className="text-fg underline decoration-terra underline-offset-4">services</Link> or the{" "}
          <Link href="/blog" className="text-fg underline decoration-terra underline-offset-4">blog</Link>.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/contact" variant="glass">Contact me</ButtonLink>
        </div>
      </div>
    </section>
  );
}
