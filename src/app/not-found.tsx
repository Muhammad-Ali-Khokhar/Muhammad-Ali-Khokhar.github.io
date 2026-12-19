import type { Metadata } from "next";

import { ButtonLink } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="wrap relative flex min-h-[60vh] flex-col items-center justify-center gap-4 overflow-hidden py-24 text-center">
      <div aria-hidden="true" className="field field-a -top-40 left-1/2 size-[520px] -translate-x-1/2" />
      <p className="eyebrow relative">404</p>
      <h1 className="relative text-[clamp(32px,4.5vw,48px)] leading-tight font-semibold tracking-[-0.03em]">
        This page doesn&apos;t exist
      </h1>
      <p className="relative text-[17px] text-muted">
        The link may be old. Everything is one click from the home page.
      </p>
      <ButtonLink href="/" className="relative mt-2">
        Back to the home page
      </ButtonLink>
    </section>
  );
}
