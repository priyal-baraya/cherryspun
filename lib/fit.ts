import { BRANDS } from "./brands";
import type { Body, Piece, Size } from "./types";

/** In size mode, top is the shopper's size in tops and dresses. */
export type Fit =
  | { mode: "size"; top: Size | null; bottom: Size | null }
  | { mode: "body"; body: Body };

export const SIZES: Size[] = ["XXS", "XS", "S", "M", "L", "XL", "XXL", "3XL", "4XL", "5XL"];
export const CM_PER_INCH = 2.54;

// Converting between inches and cm rounds numbers slightly. Without this
// allowance, 36 in typed as 91.5 cm would jump up a whole size.
const ROUNDING_ALLOWANCE = 0.2;

/**
 * The shopper's size in this piece's brand.
 * undefined: no size filter applies. null: the brand has no size that fits.
 */
export function sizeFor(piece: Piece, fit: Fit | null): Size | null | undefined {
  if (!fit || piece.type === "extra") return undefined;
  if (fit.mode === "size") return (piece.type === "bottom" ? fit.bottom : fit.top) ?? undefined;

  const [bust, waist, hips] = fit.body.map((n) => n - ROUNDING_ALLOWANCE);
  const { chart } = BRANDS[piece.brand];
  return (
    SIZES.find((size) => {
      const max = chart[size];
      if (!max) return false;
      const upper = bust <= max[0];
      const lower = waist <= max[1] && hips <= max[2];
      return piece.type === "dress" ? upper && lower : piece.type === "top" ? upper : lower;
    }) ?? null
  );
}

/** What a size fits in this piece's brand, in the shopper's unit. */
export function sizeLimits(piece: Piece, size: Size, unit: "in" | "cm"): string | null {
  const max = BRANDS[piece.brand].chart[size];
  if (!max) return null;
  const show = (inches: number) => `${unit === "cm" ? convert(String(inches), "cm") : inches} ${unit}`;
  const bust = `a bust up to ${show(max[0])}`;
  const waist = `a waist up to ${show(max[1])}`;
  const hips = `hips up to ${show(max[2])}`;
  if (piece.type === "top") return bust;
  return piece.type === "dress" ? `${bust}, ${waist} and ${hips}` : `${waist} and ${hips}`;
}

/** The sizes in stock, such as "S to L", or "S, L" when one between them is sold out. */
export function sizeRange(piece: Piece): string {
  const { sizes } = piece;
  if (sizes.length === 1) return `${sizes[0]} only`;
  const made = SIZES.filter((size) => BRANDS[piece.brand].chart[size]);
  const unbroken = made.indexOf(sizes.at(-1)!) - made.indexOf(sizes[0]) === sizes.length - 1;
  return unbroken ? `${sizes[0]} to ${sizes.at(-1)}` : sizes.join(", ");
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
