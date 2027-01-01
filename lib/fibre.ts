import type { Piece } from "./types";

const NATURAL = new Set(["cotton", "linen", "silk", "wool", "hemp", "jute"]);

// These start as wood pulp but are made with chemical processing, so they're
// never called natural. Rayon is viscose, and Tencel is a brand of lyocell and modal.
const WOOD_PULP = new Set(["viscose", "rayon", "modal", "lyocell", "tencel"]);

/** The least natural fibre, viscose, modal and lyocell a piece needs to be on the site. */
export const MINIMUM_PERCENT = 80;

const share = (piece: Pick<Piece, "fibres">, counts: (name: string) => boolean) =>
  piece.fibres && piece.fibres.filter((f) => counts(f.name)).reduce((sum, f) => sum + f.percent, 0);

/** Share of natural fibre, or null when the brand doesn't list the fabric. */
export const naturalPercent = (piece: Pick<Piece, "fibres">): number | null => share(piece, (name) => NATURAL.has(name));

/** Share of natural fibre, viscose, modal and lyocell together, or null when the fabric isn't listed. */
export const naturalOrViscosePercent = (piece: Pick<Piece, "fibres">): number | null =>
  share(piece, (name) => NATURAL.has(name) || WOOD_PULP.has(name));

/** Whether a piece belongs on the site at all. One with no listed fabric never does. */
export const isAllowed = (piece: Pick<Piece, "fibres">): boolean => (naturalOrViscosePercent(piece) ?? 0) >= MINIMUM_PERCENT;

export function fibreLabel(piece: Pick<Piece, "fibres">): string {
  if (!piece.fibres) return "Fabric not listed";
  return piece.fibres.map((f) => `${f.percent}% ${f.name}`).join(", ");
}
