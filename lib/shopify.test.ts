import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { describe, expect, it } from "vitest";
import example from "../brands/example.json";
import { fetchProducts, plainText, problemsIn, readFibres, readType, toPiece, unnaturalLining, type BrandFile, type ShopProduct } from "./shopify";

const file: BrandFile = {
  ...(example as unknown as BrandFile), name: "Made-up Brand", shop: "shop.example", permission: "Said yes by email, 1 Jan 2027", pieces: {},
};

/** A made-up product. Nothing here comes from a real shop. */
const product = (change: Partial<ShopProduct> = {}): ShopProduct => ({
  title: "Marigold Dress", handle: "marigold-dress", product_type: "Dress",
  body_html: "<p>A swishy one.</p><p>Shell: 100% Cotton<br>Lining: 100% Cotton</p>",
  options: [{ name: "Size", values: ["S", "M", "L"] }],
  variants: ["S", "M", "L"].map((size) => ({ option1: size, option2: null, option3: null, available: size !== "M", price: "2599.00" })),
  images: [{ src: "https://photos.example/a.jpg?v=1", width: 1080, height: 1350 }],
  ...change,
});
const withText = (body_html: string) => product({ body_html });
const run = (p: ShopProduct, change: Partial<BrandFile> = {}) => toPiece(p, "made-up", { ...file, ...change });
const reason = (p: ShopProduct, change?: Partial<BrandFile>) => {
  const result = run(p, change);
  return result.kind === "added" ? "added" : `${result.kind}: ${result.reason}`;
};

describe("reading the fabric", () => {
  it.each([
    ["Shell: 100% Cotton", "100 cotton"],
    ["Fabric Specifications Shell: 98 % Cotton, 2% Lurex Lining: Double lined in 100% Cotton", "98 cotton, 2 lurex"],
    ["Fabric: 62.5% linen / 37.5% cotton", "62.5 linen, 37.5 cotton"],
    ["Shell: 100% Cotton (Handloom + Denim)", "100 cotton"],
    ["Shell: 100% Modal (Satin Weave)\nLining: 100% Mul Cotton", "100 modal"],
  ])("reads '%s'", (text, expected) => {
    expect(readFibres(text)?.map((f) => `${f.percent} ${f.name}`).join(", ")).toBe(expected);
  });
  it.each([
    ["no percentage", "Shell: Handloom Cotton"],
    ["two fibres in one claim", "Shell: 100% Modal Silk"],
    ["a blend", "Fabric: 100% cotton blend"],
    ["a look-alike", "Fabric: 100% vegan silk"],
    ["numbers that don't reach 100", "Fabric: 60% cotton, 30% linen"],
    ["an unknown fibre", "Fabric: 90% cotton, 10% other"],
    ["names before numbers", "Fabric: Cotton 60%, Linen 40%, Silk"],
    ["two sides that differ", "Shell: 100% silk\nShell: 100% cotton"],
    ["a percentage about something else", "Wear it with our 100% linen trousers."],
    ["only the lining", "Lining: 100% cotton"],
    ["nothing", ""],
  ])("gives no answer for %s", (_, text) => expect(readFibres(text)).toBeNull());
  it("spots a lining that isn't natural", () => {
    expect(unnaturalLining("Material: Cotton\nLining: Crepe")).toBe("crepe");
    expect(unnaturalLining("Shell: 100% Cotton\nLining: Mul Cotton")).toBeNull();
  });
});

describe("reading the type", () => {
  it.each([
    ["", "Breezy Maxi Skirt", "bottom"], ["", "Linen Shirt Dress", "dress"], ["Top", "Dress-up Halter", "top"],
    ["", "Woven Tote Bag", "extra"], ["", "Six-yard Saree", null],
  ])("'%s' '%s' is %s", (product_type, title, type) => expect(readType({ product_type, title })).toBe(type));
});

describe("turning a product into a piece", () => {
  it("keeps the facts, and only the sizes in stock", () => {
    expect(run(product())).toEqual({
      kind: "added", notes: [],
      piece: {
        id: "made-up-marigold-dress", name: "Marigold Dress", brand: "made-up", type: "dress", price: 2599,
        fibres: [{ name: "cotton", percent: 100 }], sizes: ["S", "L"], tags: expect.arrayContaining(["playful", "breezy"]),
        url: "https://shop.example/products/marigold-dress",
        photo: { src: "https://photos.example/a.jpg?v=1", width: 1080, height: 1350 },
      },
    });
  });
  it("asks instead of guessing", () => {
    expect(reason(withText("Shell: Handloom Cotton"))).toMatch(/^ask: What is the fabric/);
    expect(reason(product({ title: "Marigold", product_type: "" }))).toMatch(/^ask: What is it/);
    expect(reason(product({ options: [{ name: "Title", values: ["Default"] }] }))).toMatch(/^ask: Which sizes/);
    expect(reason(product(), { chart: { XS: [32, 26, 35] } })).toMatch(/^ask: No size in stock/);
    expect(reason(product({ images: [] }))).toMatch(/^ask: Is there a photo/);
    expect(reason(product({ title: "Plain Dress" }), { tags: [] })).toMatch(/^ask: Which feelings/);
  });
  it("leaves out what the site shouldn't show", () => {
    expect(reason(withText("Shell: 100% Polyester"))).toBe("left out: Only 0% natural fibre, viscose, modal or lyocell");
    expect(reason(withText("Shell: 70% Cotton, 30% Polyester"))).toMatch(/^left out: Only 70%/);
    expect(run(withText("Shell: 80% Cotton, 20% Polyester")).kind).toBe("added");
    expect(run(withText("Shell: 100% Modal"))).toMatchObject({ kind: "added", piece: { fibres: [{ name: "modal", percent: 100 }] } });
    expect(reason(withText("Shell: 100% Cotton<br>Lining: Crepe"))).toBe("left out: The lining is crepe");
    expect(reason(product({ title: "Lime Co-ord Set" }))).toMatch(/^left out: Sold as a set/);
    expect(reason(product({ title: "Gift Card" }))).toBe("left out: Gift card");
    expect(reason(product({ variants: product().variants.map((v) => ({ ...v, available: false })) }))).toBe("left out: Sold out");
    expect(reason(product({ options: [...product().options, { name: "Fabric", values: ["Cotton", "Satin"] }] }))).toMatch(/more than one fabric/);
  });
  it("uses what the brand confirmed", () => {
    const pieces = { "marigold-dress": { fibres: { cotton: 80, silk: 20 }, tags: ["festive" as const] } };
    expect(run(withText("Shell: Handloom Cotton"), { pieces })).toMatchObject({
      piece: { fibres: [{ name: "cotton", percent: 80 }, { name: "silk", percent: 20 }], tags: ["festive"] },
    });
  });
  it("skips banners and tiny pictures, and understands other names for sizes", () => {
    const result = run(
      product({
        images: [
          { src: "https://photos.example/banner.svg?v=1", width: 1080, height: 1350 },
          { src: "https://photos.example/tiny.jpg", width: 200, height: 250 },
          { src: "https://photos.example/real.png", width: 900, height: 1200 },
        ],
        variants: ["2XL", "XXS", "Custom"].map((option1) => ({ option1, option2: null, option3: null, available: true, price: "900" })),
      }),
      { chart: { XXS: [30, 24, 33], XXL: [42, 36, 45] } },
    );
    expect(result).toMatchObject({ piece: { sizes: ["XXS", "XXL"], photo: { src: "https://photos.example/real.png" } } });
  });
  it("turns a description into plain text", () => {
    expect(plainText("<style>p{}</style><p>Shell:&nbsp;100% Cotton &amp; <b>soft</b></p><script>x()</script>")).toBe("Shell: 100% Cotton & soft");
  });
});

describe("the brand file", () => {
  it("must record the brand's permission", () => {
    expect(problemsIn(file)).toEqual([]);
    expect(problemsIn(example as unknown as BrandFile)).toEqual([expect.stringMatching(/permission/)]);
  });
  it("explains what's wrong", () => {
    expect(problemsIn({} as BrandFile).length).toBeGreaterThan(5);
    const wrong = { ...file, chart: { S: [34, 28] }, pieces: { a: { fibres: { cotton: 90 } } } } as unknown as BrandFile;
    expect(problemsIn(wrong)).toEqual(["Size S needs bust, waist and hips in inches.", "The fibres for a don't add up to 100."]);
  });
});

describe("reading a shop", () => {
  const serve = async (currency: string, count: number, check: (shop: string) => Promise<void>) => {
    const server = createServer((req, res) => {
      const url = new URL(req.url!, "http://x");
      if (url.pathname === "/cart.js") return void res.end(JSON.stringify({ currency }));
      const start = (Number(url.searchParams.get("page")) - 1) * 250;
      res.end(count < 0 ? "<html>Password</html>" : JSON.stringify({ products: Array.from({ length: Math.min(250, count - start) }, () => product()) }));
    });
    await new Promise<void>((ready) => server.listen(0, "127.0.0.1", ready));
    await check(`http://127.0.0.1:${(server.address() as AddressInfo).port}`).finally(() => server.close());
  };
  it("reads every page", () => serve("INR", 260, async (shop) => expect(await fetchProducts(shop)).toHaveLength(260)));
  it("refuses prices that aren't in rupees", () => serve("USD", 1, async (shop) => expect(fetchProducts(shop)).rejects.toThrow(/USD, not rupees/)));
  it("explains when there's no product list", () => serve("INR", -1, async (shop) => expect(fetchProducts(shop)).rejects.toThrow(/may not be a Shopify shop/)));
});
