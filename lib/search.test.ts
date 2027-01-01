import { describe, expect, it } from "vitest";
import { fibreLabel, naturalOrViscosePercent, naturalPercent } from "./fibre";
import { ALL_PIECES, PIECES } from "./pieces";
import { parseQuery, search, type Query } from "./search";
import { STARTERS } from "./starters";

const ask = (vibe: string, rest: Partial<Query> = {}) =>
  search(PIECES, { vibe, price: "5000", viscose: "yes", ...rest });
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
  it("counts viscose, modal and lyocell separately, and never polyester or stretch", () => {
    const fibres = [["cotton", 40], ["modal", 30], ["lyocell", 15], ["polyester", 10], ["elastane", 5]].map(([name, percent]) => ({ name: String(name), percent: Number(percent) }));
    expect(naturalPercent({ fibres })).toBe(40);
    expect(naturalOrViscosePercent({ fibres })).toBe(85);
    expect(naturalOrViscosePercent({ fibres: null })).toBeNull();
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
  it("respects the price limit", () => {
    for (const p of ask("festive diwali", { price: "2500" }).pieces) expect(p.price).toBeLessThanOrEqual(2500);
  });
  it("only ever shows pieces that are at least 80% natural, viscose, modal or lyocell", () => {
    for (const p of PIECES) expect(naturalOrViscosePercent(p), p.id).toBeGreaterThanOrEqual(80);
    const left = ALL_PIECES.filter((p) => !PIECES.includes(p)).map((p) => p.id);
    expect(left).toEqual(["coffee-knit-tee", "mystery-satin-scarf", "blush-poly-shirt"]);
    const shown = search(ALL_PIECES, { vibe: "zzz qqq", price: "any", viscose: "yes" }).pieces;
    expect(shown).toEqual(PIECES);
  });
  it("includes viscose, modal and lyocell until the shopper turns them off", () => {
    const all = ids("zzz qqq", { price: "any" });
    const without = ids("zzz qqq", { price: "any", viscose: "no" });
    expect(all).toContain("marigold-festive-skirt");
    expect(all.filter((id) => !without.includes(id))).toEqual(["marigold-festive-skirt", "black-modal-tee", "wine-viscose-dress", "sage-lyocell-trousers", "rose-viscose-scarf"]);
    expect(without.every((id) => all.includes(id))).toBe(true);
    for (const p of PIECES.filter((p) => without.includes(p.id))) expect(naturalPercent(p), p.id).toBeGreaterThanOrEqual(80);
  });
  it.each(STARTERS)("'%s' still gives a full look with them turned off", (vibe) => {
    expect(new Set(ask(vibe, { viscose: "no" }).pieces.map((p) => p.type))).toEqual(new Set(["dress", "top", "bottom", "extra"]));
  });
  it("judges each piece, not its brand, when a brand sells polyester too", () => {
    const found = ids("romantic evening pink", { price: "any" });
    expect(found).not.toContain("blush-poly-shirt");
    expect(found.map((id) => PIECES.find((p) => p.id === id)!.brand)).toContain("B");
  });
  it("never shows a piece with no listed fabric", () => {
    expect(ids("y2k pink", { price: "any" })).not.toContain("mystery-satin-scarf");
  });
  it("shows everything, and admits it, when it doesn't know the vibe", () => {
    const result = ask("zzz qqq");
    expect(result.understood).toBe(false);
    expect(result.pieces.length).toBeGreaterThan(10);
  });
});

describe("parseQuery", () => {
  it("falls back to defaults for missing or odd values", () => {
    expect(parseQuery({})).toEqual({ vibe: "", price: "5000", viscose: "yes" });
    expect(parseQuery({ viscose: "no" }).viscose).toBe("no");
    expect(parseQuery({ viscose: "maybe" }).viscose).toBe("yes");
    expect(parseQuery({ vibe: ["a  b", "c"], price: "-1" })).toEqual({ vibe: "a b", price: "5000", viscose: "yes" });
    expect(parseQuery({ vibe: "x".repeat(500) }).vibe).toHaveLength(60);
  });
});
