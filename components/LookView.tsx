"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { rupees } from "@/lib/format";
import { goesWith, missingTypes } from "@/lib/pairing";
import { PIECES } from "@/lib/pieces";
import { useShopper } from "@/lib/shopper";
import type { PieceType } from "@/lib/types";
import { PieceCard } from "./PieceCard";

// One of each type, for a look with nothing in it yet.
const FIRST_PICKS = (["dress", "top", "bottom", "extra"] as const).flatMap((type) => PIECES.find((p) => p.type === type) ?? []);

/** Such as "a bottom and a bag or scarf". */
function needs(missing: PieceType[]): string {
  if (missing.includes("dress")) return "a dress, or a top and a bottom";
  const names = { dress: "a dress", top: "a top", bottom: "a bottom", extra: "a bag or scarf" };
  return missing.map((type) => names[type]).join(" and ");
}

/** The shopper's own look, or one a friend sent them as a link. */
export function LookView({ sharedIds }: { sharedIds: string[] }) {
  const { picks, togglePick, addPicks, fit } = useShopper();
  const router = useRouter();
  const [message, setMessage] = useState("");

  const shared = PIECES.filter((p) => sharedIds.includes(p.id));
  const isShared = shared.length > 0;
  const pieces = isShared ? shared : PIECES.filter((p) => picks.includes(p.id));
  const total = rupees(pieces.reduce((sum, p) => sum + p.price, 0));

  const missing = missingTypes(pieces.map((p) => p.type));
  const newest = PIECES.find((p) => p.id === picks.at(-1));
  const ideas = !isShared && newest ? goesWith(newest, PIECES, missing) : [];

  async function share() {
    const url = `${location.origin}/look?pieces=${pieces.map((p) => p.id).join(",")}`;
    try {
      if (navigator.share && matchMedia("(pointer: coarse)").matches) await navigator.share({ title: "My look", url });
      else {
        await navigator.clipboard.writeText(url);
        setMessage("Link copied.");
      }
    } catch (error) {
      // Closing the phone's share menu isn't a problem. Anything else is.
      if (!(error instanceof DOMException && error.name === "AbortError")) setMessage(`Copy this link: ${url}`);
    }
  }

  const card = (piece: (typeof PIECES)[number]) => (
    <PieceCard key={piece.id} piece={piece} fit={fit} picked={picks.includes(piece.id)} onToggle={() => togglePick(piece.id)} />
  );

  if (pieces.length === 0) {
    return (
      <main id="main" className="look">
        <h1 className="title">Your look</h1>
        <p className="lead">Nothing here yet. Tap + on any piece and it&apos;s saved here, even if you close the page.</p>
        <Link href="/" className="button primary">Find pieces</Link>
        <section aria-labelledby="start-title">
          <h2 id="start-title" className="section-title">Or start with one of these</h2>
          <div className="grid">{FIRST_PICKS.map(card)}</div>
        </section>
      </main>
    );
  }

  return (
    <main id="main" className="look">
      <div className="look-top">
        <div>
          <h1 className="title">{isShared ? "A look for you" : "Your look"}</h1>
          <p>{pieces.length} {pieces.length === 1 ? "piece" : "pieces"}, <strong>{total}</strong></p>
        </div>
        {isShared ? (
          <button
            type="button"
            className="button primary"
            onClick={() => {
              addPicks(shared.map((p) => p.id));
              router.push("/look");
            }}
          >
            Save to my look
          </button>
        ) : (
          <button type="button" className="button primary" onClick={share}>Share this look</button>
        )}
      </div>
      <p className="note" role="status">{message}</p>
      <h2 className="visually-hidden">Pieces in this look</h2>
      <div className="grid">{pieces.map(card)}</div>

      {ideas.length > 0 && (
        <section aria-labelledby="ideas-title">
          <h2 id="ideas-title" className="section-title">Still needs {needs(missing)}</h2>
          <div className="grid">{ideas.map(card)}</div>
        </section>
      )}
    </main>
  );
}
