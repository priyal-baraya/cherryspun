import { expect, it } from "vitest";
import { BRANDS } from "./brands";
import { PIECES } from "./pieces";

it("gives every piece a known brand, real sizes and, when it has a photo, a shop link", () => {
  for (const p of PIECES) {
    expect(BRANDS[p.brand], p.id).toBeDefined();
    for (const size of p.sizes) expect(BRANDS[p.brand].chart[size], `${p.id} ${size}`).toBeDefined();
    if (p.photo) expect(p.url, p.id).toMatch(/^https?:\/\//);
  }
});
