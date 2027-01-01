import Link from "next/link";
import { rupees } from "@/lib/format";
import { PIECES } from "@/lib/pieces";
import { parseQuery, search } from "@/lib/search";
import { STARTERS } from "@/lib/starters";
import type { Piece, PieceType } from "@/lib/types";
import { PieceArt } from "./PieceArt";

/** Three of a vibe's best pieces, of different types, led by a type the boards before it haven't led with much. */
function boardPieces(pieces: Piece[], leads: PieceType[]): Piece[] {
  const best = pieces.slice(0, 8);
  const timesLed = (p: Piece) => (p.type === "extra" ? Infinity : leads.filter((type) => type === p.type).length);
  const chosen = best.toSorted((a, b) => timesLed(a) - timesLed(b)).slice(0, 1);
  while (chosen.length < 3) {
    const left = best.filter((p) => !chosen.includes(p));
    const next = left.find((p) => chosen.every((c) => c.type !== p.type)) ?? left[0];
    if (!next) break;
    chosen.push(next);
  }
  return chosen;
}

/** One board per starter vibe. */
export function VibeBoards() {
  const leads: PieceType[] = [];
  return (
    <section className="boards" aria-labelledby="boards-title">
      <h2 id="boards-title" className="section-title">Four moods to start with</h2>
      <ul>
        {STARTERS.map((vibe) => {
          const query = parseQuery({ vibe });
          const { pieces } = search(PIECES, query);
          const photos = boardPieces(pieces, leads);
          leads.push(...photos.slice(0, 1).map((p) => p.type));
          return (
            <li key={vibe}>
              <Link href={{ pathname: "/feed", query }} className="board">
                <span className="board-photos">
                  {photos.map((piece) => <PieceArt key={piece.id} piece={piece} />)}
                </span>
                <span className="board-name">{vibe}</span>
                <span>{pieces.length} pieces from {rupees(Math.min(...pieces.map((p) => p.price)))}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
