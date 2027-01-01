import type { BrandId, Piece, Size } from "./types";

/** Bust, waist and hips, always in inches. */
export type Body = [bust: number, waist: number, hips: number];

export type Fit =
  | { mode: "size"; top: Size | null; bottom: Size | null }
  | { mode: "body"; body: Body };

export const SIZES: Size[] = ["XS", "S", "M", "L", "XL"];
export const CM_PER_INCH = 2.54;

// Made-up sample charts: the largest body measurement each size fits, in inches.
const CHART: Record<BrandId, Partial<Record<Size, Body>>> = {
  A: { XS: [32, 26, 35], S: [34, 28, 37], M: [36, 30, 39], L: [38, 32, 41], XL: [40, 34, 43] },
  B: { XS: [31, 25, 34], S: [33, 27, 36], M: [35, 29, 38], L: [37, 31, 40], XL: [39, 33, 42] },
  C: { S: [35, 28, 38], M: [38, 31, 41], L: [41, 34, 44], XL: [44, 37, 47] },
};

// Converting between inches and cm rounds numbers slightly. Without this
// allowance, 36 in typed as 91.5 cm would jump up a whole size.
const ROUNDING_ALLOWANCE = 0.2;

/**
 * The shopper's size in this piece's brand.
 * undefined: no size filter applies. null: the brand has no size that fits.
 */
export function sizeFor(piece: Piece, fit: Fit | null): Size | null | undefined {
  if (!fit || piece.type === "extra") return undefined;
  if (fit.mode === "size") return (piece.type === "top" ? fit.top : fit.bottom) ?? undefined;

  const [bust, waist, hips] = fit.body.map((n) => n - ROUNDING_ALLOWANCE);
  const chart = CHART[piece.brand];
  return (
    SIZES.find((size) => {
      const max = chart[size];
      if (!max) return false;
      return piece.type === "top" ? bust <= max[0] : waist <= max[1] && hips <= max[2];
    }) ?? null
  );
}

/** What a size fits in this piece's brand, in the shopper's unit. */
export function sizeLimits(piece: Piece, size: Size, unit: "in" | "cm"): string | null {
  const max = CHART[piece.brand][size];
  if (!max) return null;
  const show = (inches: number) => `${unit === "cm" ? convert(String(inches), "cm") : inches} ${unit}`;
  return piece.type === "top"
    ? `a bust up to ${show(max[0])}`
    : `a waist up to ${show(max[1])} and hips up to ${show(max[2])}`;
}

/** True when the piece is in stock in the shopper's size, or no size applies. */
export function fits(piece: Piece, fit: Fit | null): boolean {
  const size = sizeFor(piece, fit);
  if (size === undefined) return true;
  return size !== null && piece.sizes.includes(size);
}

/** Turns three typed values into a Body, or null if any is missing or unlikely. */
export function parseBody(values: [string, string, string], unit: "in" | "cm"): Body | null {
  const inches = values.map((v) => (v.trim() === "" ? NaN : Number(v) / (unit === "cm" ? CM_PER_INCH : 1)));
  return inches.every((n) => n >= 24 && n <= 60) ? (inches as Body) : null;
}

/** Converts a typed value to the other unit, to the nearest half. */
export function convert(value: string, to: "in" | "cm"): string {
  const n = Number(value);
  if (value.trim() === "" || Number.isNaN(n)) return "";
  return String(Math.round(n * (to === "cm" ? CM_PER_INCH : 1 / CM_PER_INCH) * 2) / 2);
}
