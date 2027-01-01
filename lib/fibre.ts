import type { Piece } from "./types";

// Viscose, modal and lyocell start as wood pulp but are made with chemical
// processing, so they don't count as natural here.
const NATURAL = new Set(["cotton", "linen", "silk", "wool", "hemp", "jute"]);

/** Share of natural fibre, or null when the brand doesn't list the fabric. */
export function naturalPercent(piece: Pick<Piece, "fibres">): number | null {
  if (!piece.fibres) return null;
  return piece.fibres
    .filter((f) => NATURAL.has(f.name))
    .reduce((sum, f) => sum + f.percent, 0);
}

export function fibreLabel(piece: Pick<Piece, "fibres">): string {
  if (!piece.fibres) return "Fabric not listed";
  return piece.fibres.map((f) => `${f.percent}% ${f.name}`).join(", ");
}
