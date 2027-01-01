import { MINIMUM_PERCENT, naturalPercent } from "./fibre";
import type { Piece, PieceType } from "./types";

/** What an outfit still needs. A dress takes the place of a top and a bottom. */
export function missingTypes(have: PieceType[]): PieceType[] {
  const has = (type: PieceType) => have.includes(type);
  const missing: PieceType[] = [];
  if (!has("dress")) {
    if (!has("top") && !has("bottom")) missing.push("dress");
    if (!has("top")) missing.push("top");
    if (!has("bottom")) missing.push("bottom");
  }
  if (!has("extra")) missing.push("extra");
  return missing;
}

const SUGGESTIONS = 4;

/** The pieces that share the most tags with this one, taking turns between the types wanted. */
export function goesWith(
  piece: Piece,
  catalogue: Piece[],
  wanted: PieceType[] = missingTypes([piece.type]),
  minimumNatural = MINIMUM_PERCENT,
): Piece[] {
  const shared = (other: Piece) =>
    other.tags.filter((tag) => piece.tags.includes(tag)).length / Math.sqrt(other.tags.length);
  const ranked = wanted.map((type) =>
    catalogue
      .filter((p) => p.type === type && (naturalPercent(p) ?? 0) >= minimumNatural)
      .sort((a, b) => shared(b) - shared(a)),
  );
  return Array.from({ length: SUGGESTIONS }, (_, turn) => ranked.flatMap((list) => list[turn] ?? []))
    .flat()
    .slice(0, SUGGESTIONS);
}
