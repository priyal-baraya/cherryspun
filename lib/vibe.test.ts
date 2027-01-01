import { describe, expect, it } from "vitest";
import { describeProfile, knowsEveryWord, MOODS, readVibe } from "./vibe";

const knows = (vibe: string) => Object.keys(readVibe(vibe)).length > 0;

describe("readVibe", () => {
  // Vibes real shoppers are likely to type. Add any that fail in testing.
  it.each([
    "coquette", "clean girl", "old money", "dark academia", "cottagecore", "office siren", "balletcore", "boho", "grunge",
    "Gilmore Girls fall", "Blair Waldorf", "Folklore", "Before Sunrise", "Mamma Mia", "Euphoria",
    "Yeh Jawaani Hai Deewani", "Jab We Met", "Rockstar", "farmers market", "airport look", "art gallery", "rooftop bar",
    "Jaipur trip", "Diwali party", "college fest", "main character",
  ])("knows '%s'", (vibe) => expect(knows(vibe)).toBe(true));

  it.each(MOODS)("knows the feeling '%s' that we offer when stuck", (mood) => expect(knows(mood)).toBe(true));

  it("reads a phrase before the words inside it", () => {
    expect(readVibe("ice cream date").pink).toBe(1);
    expect(readVibe("cherry blossom").red).toBeUndefined();
  });

  it("skips a word the shopper says they don't want", () => {
    expect(readVibe("college, not too formal")).toEqual(readVibe("college"));
    expect(readVibe("no pink, cosy")).toEqual(readVibe("cosy"));
  });
});

it("describes a vibe in plain words", () => {
  expect(describeProfile(readVibe("romantic"))).toBe("romantic");
  expect(describeProfile(readVibe("y2k"))).toBe("Y2K and playful");
  expect(describeProfile({})).toBe("");
});

it("knows when the word list is enough on its own", () => {
  for (const vibe of ["old money", "clean girl", "a date in Paris"]) expect(knowsEveryWord(vibe), vibe).toBe(true);
  for (const vibe of ["zzz", "girl", "Phoebe Bridgers concert", "college, not too formal"]) expect(knowsEveryWord(vibe), vibe).toBe(false);
});
