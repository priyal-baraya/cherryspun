import Link from "next/link";
import { rupees } from "@/lib/format";
import { PIECES } from "@/lib/pieces";
import { parseQuery, search } from "@/lib/search";
import { STARTERS } from "@/lib/starters";
import { PieceArt } from "./PieceArt";

/** One board per starter vibe, showing its three best pieces. */
export function VibeBoards() {
  return (
    <section className="boards" aria-labelledby="boards-title">
      <h2 id="boards-title" className="section-title">Four vibes to start with</h2>
      <ul>
        {STARTERS.map((vibe) => {
          const query = parseQuery({ vibe });
          const { pieces } = search(PIECES, query);
          return (
            <li key={vibe}>
              <Link href={{ pathname: "/feed", query }} className="board">
                <span className="board-photos">
                  {pieces.slice(0, 3).map((piece) => <PieceArt key={piece.id} art={piece.art} />)}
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
