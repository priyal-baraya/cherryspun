export type PieceType = "top" | "bottom" | "extra";
export type Size = "XS" | "S" | "M" | "L" | "XL";
export type BrandId = "A" | "B" | "C";
export type ArtKind = "shirt" | "bag" | "trousers" | "vest" | "jeans" | "scarf" | "tee" | "skirt";

export const TAGS = [
  // feelings and occasions
  "romantic", "evening", "moody", "retro", "y2k", "cosy", "earthy",
  "breezy", "crisp", "festive", "playful", "casual",
  // colours
  "red", "pink", "blue", "green", "brown", "cream", "white", "black",
] as const;
export type Tag = (typeof TAGS)[number];

export type Fibre = { name: string; percent: number };

export type Piece = {
  id: string;
  name: string;
  brand: BrandId;
  type: PieceType;
  price: number;
  /** null means the brand doesn't list the fabric. We never guess. */
  fibres: Fibre[] | null;
  /** Sizes in stock. Empty for one-size pieces. */
  sizes: Size[];
  tags: Tag[];
  /** The piece on the brand's own site. Sample pieces don't have one. */
  url?: string;
  /** plain leaves off the star on a tee. */
  art: { kind: ArtKind; plain?: boolean; main: string; shade: string; detail: string };
};
