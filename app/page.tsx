import Link from "next/link";
import { Suspense } from "react";
import { FabricLabel } from "@/components/FabricLabel";
import { PieceArt } from "@/components/PieceArt";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { VibeBoards } from "@/components/VibeBoards";
import { VibeForm } from "@/components/VibeForm";
import { PIECES } from "@/lib/pieces";
import { parseQuery } from "@/lib/search";

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

const piece = (id: string) => {
  const found = PIECES.find((p) => p.id === id);
  if (!found) throw new Error(`No piece called ${id}`);
  return found;
};

// A mix of colours and shapes for the first screen.
const WINDOW = [
  "cherry-slip-dress", "sky-poplin-shirt", "indigo-flared-jeans",
  "pink-baby-tee", "crochet-bag", "olive-linen-waistcoat",
].map(piece);

async function FilledForm({ searchParams }: Props) {
  const query = parseQuery(await searchParams);
  return <VibeForm key={JSON.stringify(query)} initial={query} />;
}

export default function Home({ searchParams }: Props) {
  const example = piece("white-linen-shirt");
  return (
    <>
      <div className="home-top">
        <SiteHeader />
        <main id="main">
          <Suspense fallback={<VibeForm initial={parseQuery({})} />}>
            <FilledForm searchParams={searchParams} />
          </Suspense>
        </main>
        <ul className="window">
          {WINDOW.map((p, place) => (
            <li key={p.id} style={{ "--place": place } as React.CSSProperties}><Link href={`/piece/${p.id}`} aria-label={p.name}><PieceArt piece={p} /></Link></li>
          ))}
        </ul>
      </div>

      <VibeBoards />

      <section className="fabric" aria-labelledby="fabric-title">
        <Link href={`/piece/${example.id}`} aria-label={example.name}><PieceArt piece={example} /></Link>
        <div>
          <h2 id="fabric-title" className="section-title">Every piece shows its fabric</h2>
          <FabricLabel piece={example} />
          <p>You choose the least natural fibre you&apos;ll accept: 60, 80 or 100%. Cotton, linen, silk, wool and hemp count. Viscose and modal don&apos;t.</p>
          <p>We check each piece, not the brand. If a brand doesn&apos;t list the fabric, we leave the piece out.</p>
        </div>
      </section>
      <SiteFooter />
    </>
  );
}
