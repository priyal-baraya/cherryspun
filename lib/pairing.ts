import { naturalPercent } from "./fibre";
import type { Piece, PieceType } from "./types";

/** Pieces of the other types that share the most tags, two of each type. */
export function goesWith(piece: Piece, catalogue: Piece[], minimumNatural = 80): Piece[] {
  const shared = (other: Piece) =>
    other.tags.filter((tag) => piece.tags.includes(tag)).length / Math.sqrt(other.tags.length);
  const best = (type: PieceType) =>
    catalogue
      .filter((p) => p.type === type && (naturalPercent(p) ?? 0) >= minimumNatural)
      .sort((a, b) => shared(b) - shared(a))
      .slice(0, 2);
  return (["top", "bottom", "extra"] as const).filter((t) => t !== piece.type).flatMap(best);
}
