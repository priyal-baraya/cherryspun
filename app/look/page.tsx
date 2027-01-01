import type { Metadata } from "next";
import { Suspense } from "react";
import { LookView } from "@/components/LookView";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = { title: "Your look" };

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

async function Look({ searchParams }: Props) {
  const { pieces } = await searchParams;
  return <LookView sharedIds={typeof pieces === "string" ? pieces.split(",") : []} />;
}

export default function LookPage({ searchParams }: Props) {
  return (
    <>
      <SiteHeader current="look" />
      <Suspense fallback={<main id="main" className="look"><p role="status">Loading your look…</p></main>}>
        <Look searchParams={searchParams} />
      </Suspense>
      <SiteFooter />
    </>
  );
}
