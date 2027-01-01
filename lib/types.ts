export type PieceType = "dress" | "top" | "bottom" | "extra";
export type Size = "XXS" | "XS" | "S" | "M" | "L" | "XL" | "XXL" | "3XL" | "4XL" | "5XL";
export type ArtKind = "shirt" | "bag" | "trousers" | "vest" | "jeans" | "scarf" | "tee" | "skirt" | "dress";

export const TAGS = [
  // feelings and occasions
  "romantic", "evening", "moody", "retro", "y2k", "cosy", "earthy",
  "breezy", "crisp", "festive", "playful", "casual",
  // colours
  "red", "pink", "blue", "green", "brown", "cream", "white", "black",
] as const;
export type Tag = (typeof TAGS)[number];

export type Fibre = { name: string; percent: number };

/** Bust, waist and hips, always in inches. */
export type Body = [bust: number, waist: number, hips: number];

export type Brand = {
  name: string;
  /** The largest body measurement each size fits. */
  chart: Partial<Record<Size, Body>>;
};

/** A drawing that stands in for a photo. plain leaves off the star on a tee. */
export type Art = { kind: ArtKind; plain?: boolean; main: string; shade: string; detail: string };
export type Photo = { src: string; width: number; height: number };

export type Piece = {
  id: string;
  name: string;
  /** A key in BRANDS. */
  brand: string;
  type: PieceType;
  price: number;
  /** null means the brand doesn't list the fabric. We never guess. */
  fibres: Fibre[] | null;
  /** Sizes in stock. Empty for one-size pieces. */
  sizes: Size[];
  tags: Tag[];
  /** The piece on the brand's own site. Sample pieces don't have one. */
  url?: string;
} & ({ art: Art; photo?: undefined } | { photo: Photo; art?: undefined });
