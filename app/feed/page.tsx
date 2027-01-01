import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { Feed } from "@/components/Feed";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { PIECES } from "@/lib/pieces";
import { parseQuery, search } from "@/lib/search";
import { understandVibe } from "@/lib/vibe-ai";

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  return { title: parseQuery(await searchParams).vibe || undefined };
}

// Matching runs on the server, which keeps the AI key private.
async function Results({ searchParams }: Props) {
  const query = parseQuery(await searchParams);
  if (!query.vibe) redirect("/");
  // Wait for a real visit, so loading pages ahead of time never costs an AI call.
  await connection();
  const profile = await understandVibe(query.vibe);
  return <Feed key={JSON.stringify(query)} query={query} result={search(PIECES, query, profile)} />;
}

// Holds the shape of the page while the vibe is being read.
function Loading() {
  return (
    <div className="feed">
      <SiteHeader />
      <main id="main">
        <p className="title" role="status">Finding pieces…</p>
        <div className="grid loading" aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => <div key={i} className="art" />)}
        </div>
      </main>
    </div>
  );
}

export default function FeedPage({ searchParams }: Props) {
  return (
    <>
      <Suspense fallback={<Loading />}>
        <Results searchParams={searchParams} />
      </Suspense>
      <SiteFooter />
    </>
  );
}
