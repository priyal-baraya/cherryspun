import { naturalPercent } from "./fibre";
import type { Piece } from "./types";
import { describeProfile, readVibe, score, type VibeProfile } from "./vibe";

export const FIBRE_OPTIONS = ["60", "80", "100"] as const;
export const PRICE_OPTIONS = ["2500", "5000", "10000", "any"] as const;
export const VIBE_MAX_LENGTH = 60;

export type Query = {
  vibe: string;
  fibre: (typeof FIBRE_OPTIONS)[number];
  price: (typeof PRICE_OPTIONS)[number];
};

type Params = Record<string, string | string[] | undefined>;

/** Reads the query from the page address, falling back to safe defaults. */
export function parseQuery(params: Params): Query {
  const one = (key: string) => {
    const value = params[key];
    return (Array.isArray(value) ? value[0] : value) ?? "";
  };
  return {
    vibe: one("vibe").replace(/\s+/g, " ").trim().slice(0, VIBE_MAX_LENGTH),
    fibre: FIBRE_OPTIONS.find((o) => o === one("fibre")) ?? "80",
    price: PRICE_OPTIONS.find((o) => o === one("price")) ?? "5000",
  };
}

// A piece must score at least this share of the best match to be shown.
const CUTOFF = 0.25;

export type SearchResult = {
  pieces: Piece[];
  /** False when we recognised nothing in the vibe and are showing everything. */
  understood: boolean;
  /** How we read the vibe, in plain words. */
  reading: string;
};

export function search(catalogue: Piece[], query: Query, profile: VibeProfile = readVibe(query.vibe)): SearchResult {
  const maxPrice = query.price === "any" ? Infinity : Number(query.price);
  const allowed = catalogue.filter((piece) => {
    const natural = naturalPercent(piece);
    // A piece with no listed fabric can't meet a minimum, so it stays out.
    return natural !== null && natural >= Number(query.fibre) && piece.price <= maxPrice;
  });

  if (Object.keys(profile).length === 0) return { pieces: allowed, understood: false, reading: "" };

  const ranked = allowed
    .map((piece) => ({ piece, score: score(piece, profile) }))
    .sort((a, b) => b.score - a.score);
  const best = ranked[0]?.score ?? 0;
  return {
    pieces: ranked.filter((r) => r.score > 0 && r.score >= best * CUTOFF).map((r) => r.piece),
    understood: true,
    reading: describeProfile(profile),
  };
}
