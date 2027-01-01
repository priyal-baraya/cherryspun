import { describe, expect, it } from "vitest";
import { fibreLabel, naturalPercent } from "./fibre";
import { PIECES } from "./pieces";
import { parseQuery, search, type Query } from "./search";
import { STARTERS } from "./starters";

const ask = (vibe: string, rest: Partial<Query> = {}) =>
  search(PIECES, { vibe, fibre: "80", price: "5000", ...rest });
const ids = (vibe: string, rest?: Partial<Query>) => ask(vibe, rest).pieces.map((p) => p.id);

describe("sample pieces", () => {
  it("have unique ids and fibres that add up to 100", () => {
    expect(new Set(PIECES.map((p) => p.id)).size).toBe(PIECES.length);
    for (const p of PIECES) if (p.fibres) expect(p.fibres.reduce((a, f) => a + f.percent, 0), p.id).toBe(100);
  });
});

describe("fibre", () => {
  it("doesn't count viscose as natural", () => {
    expect(naturalPercent({ fibres: [{ name: "cotton", percent: 65 }, { name: "viscose", percent: 35 }] })).toBe(65);
  });
  it("says so when the fabric isn't listed", () => {
    expect(naturalPercent({ fibres: null })).toBeNull();
    expect(fibreLabel({ fibres: null })).toBe("Fabric not listed");
  });
});

describe("search", () => {
  it.each(STARTERS)("'%s' gives enough to build a full look", (vibe) => {
    const { pieces, understood } = ask(vibe);
    expect(understood).toBe(true);
    expect(pieces.length).toBeGreaterThanOrEqual(6);
    expect(new Set(pieces.map((p) => p.type))).toEqual(new Set(["dress", "top", "bottom", "extra"]));
  });
  it("gives different vibes different top picks", () => {
    expect(new Set(STARTERS.map((v) => ids(v)[0])).size).toBe(STARTERS.length);
  });
  it("puts cherry pieces first for a candlelit dinner", () => {
    expect(ids(STARTERS[0]).slice(0, 3)).toContain("cherry-slip-skirt");
  });
  it("ignores capitals, punctuation and plurals", () => {
    expect(ids("CANDLES!! dinners")).toEqual(ids("candle dinner"));
  });
  it("matches whole words only", () => {
    expect(ask("spoonful").understood).toBe(false);
  });
  it("respects the fibre minimum and price limit", () => {
    for (const p of ask("festive diwali", { fibre: "100", price: "2500" }).pieces) {
      expect(naturalPercent(p)).toBe(100);
      expect(p.price).toBeLessThanOrEqual(2500);
    }
    expect(ids("festive", { fibre: "60", price: "any" })).toContain("marigold-festive-skirt");
    expect(ids("festive", { fibre: "80", price: "any" })).not.toContain("marigold-festive-skirt");
  });
  it("judges each piece, not its brand, when a brand sells polyester too", () => {
    const found = ids("romantic evening pink", { fibre: "60", price: "any" });
    expect(found).not.toContain("blush-poly-shirt");
    expect(found.map((id) => PIECES.find((p) => p.id === id)!.brand)).toContain("B");
  });
  it("never shows a piece with no listed fabric", () => {
    expect(ids("y2k pink", { fibre: "60", price: "any" })).not.toContain("mystery-satin-scarf");
  });
  it("shows everything, and admits it, when it doesn't know the vibe", () => {
    const result = ask("zzz qqq");
    expect(result.understood).toBe(false);
    expect(result.pieces.length).toBeGreaterThan(10);
  });
});

describe("parseQuery", () => {
  it("falls back to defaults for missing or odd values", () => {
    expect(parseQuery({})).toEqual({ vibe: "", fibre: "80", price: "5000" });
    expect(parseQuery({ vibe: ["a  b", "c"], fibre: "7", price: "-1" })).toEqual({ vibe: "a b", fibre: "80", price: "5000" });
    expect(parseQuery({ vibe: "x".repeat(500) }).vibe).toHaveLength(60);
  });
});
