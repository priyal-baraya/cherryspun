import { describe, expect, it } from "vitest";
import { convert, fits, parseBody, sizeFor, sizeLimits, sizeRange, type Fit } from "./fit";
import { PIECES } from "./pieces";

const piece = (id: string) => PIECES.find((p) => p.id === id)!;
const body = (b: string, w: string, h: string, unit: "in" | "cm" = "in"): Fit => ({
  mode: "body",
  body: parseBody([b, w, h], unit)!,
});

describe("sizing", () => {
  it("gives the same body different sizes in different brands", () => {
    const me = body("36", "30", "39");
    expect(sizeFor(piece("white-linen-shirt"), me)).toBe("M");
    expect(sizeFor(piece("plum-ribbed-tee"), me)).toBe("L");
    expect(sizeFor(piece("maroon-khadi-waistcoat"), me)).toBe("M");
  });
  it("gives the same sizes in cm as in inches", () => {
    const inches = body("36", "30", "39");
    const cm = body(convert("36", "cm"), convert("30", "cm"), convert("39", "cm"), "cm");
    for (const p of PIECES) expect(sizeFor(p, cm), p.id).toBe(sizeFor(p, inches));
  });
  it("hides pieces that are out of stock in your size", () => {
    expect(fits(piece("plum-ribbed-tee"), { mode: "size", top: "M", bottom: null })).toBe(false);
    expect(fits(piece("plum-ribbed-tee"), { mode: "size", top: "S", bottom: null })).toBe(true);
  });
  it("only filters the half you gave a size for", () => {
    expect(fits(piece("light-flared-jeans"), { mode: "size", top: "XL", bottom: null })).toBe(true);
  });
  it("checks bust, waist and hips for a dress", () => {
    const dress = piece("sky-linen-sundress");
    expect(sizeFor(dress, body("34", "28", "37"))).toBe("S");
    expect(sizeFor(dress, body("34", "28", "41"))).toBe("L");
    expect(sizeFor(dress, body("38", "28", "37"))).toBe("L");
    expect(sizeLimits(dress, "S", "in")).toBe("a bust up to 34 in, a waist up to 28 in and hips up to 37 in");
    expect(fits(piece("pink-cotton-mini"), { mode: "size", top: "L", bottom: "S" })).toBe(false);
  });
  it("doesn't hide a sold-out size in the middle", () => {
    expect(sizeRange(piece("white-linen-shirt"))).toBe("S to L");
    expect(sizeRange(piece("plum-ribbed-tee"))).toBe("XS, S, L, XL");
    expect(sizeRange({ ...piece("white-linen-shirt"), sizes: ["M"] })).toBe("M only");
  });
  it("never filters one-size pieces", () => {
    expect(fits(piece("crochet-bag"), body("58", "58", "58"))).toBe(true);
  });
  it("hides a piece when the brand has no size that fits", () => {
    expect(sizeFor(piece("white-linen-shirt"), body("50", "45", "55"))).toBeNull();
    expect(fits(piece("white-linen-shirt"), body("50", "45", "55"))).toBe(false);
  });
  it("rejects missing, unlikely or broken numbers", () => {
    expect(parseBody(["36", "", "39"], "in")).toBeNull();
    expect(parseBody(["36", "30", "3.9.1"], "in")).toBeNull();
    expect(parseBody(["36", "30", "39"], "cm")).toBeNull();
  });
});
