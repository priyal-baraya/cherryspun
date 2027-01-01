import { expect, it } from "vitest";
import { naturalPercent } from "./fibre";
import { sizeLimits } from "./fit";
import { goesWith } from "./pairing";
import { PIECES } from "./pieces";

it("suggests two of each other type, all mostly natural fibre", () => {
  for (const piece of PIECES) {
    const pairs = goesWith(piece, PIECES);
    expect(pairs, piece.id).toHaveLength(4);
    expect(pairs.some((p) => p.type === piece.type)).toBe(false);
    expect(pairs.every((p) => (naturalPercent(p) ?? 0) >= 80)).toBe(true);
  }
});

it("describes what a size fits, in the shopper's unit", () => {
  const shirt = PIECES.find((p) => p.id === "white-linen-shirt")!;
  const jeans = PIECES.find((p) => p.id === "indigo-flared-jeans")!;
  expect(sizeLimits(shirt, "M", "in")).toBe("a bust up to 36 in");
  expect(sizeLimits(shirt, "M", "cm")).toBe("a bust up to 91.5 cm");
  expect(sizeLimits(jeans, "L", "in")).toBe("a waist up to 31 in and hips up to 40 in");
});
