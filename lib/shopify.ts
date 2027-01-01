import { MINIMUM_PERCENT, naturalOrViscosePercent } from "./fibre.ts";
import { TAGS, type Body, type Fibre, type Photo, type Piece, type PieceType, type Size, type Tag } from "./types.ts";
import { readVibe } from "./vibe.ts";

/** One file per brand in brands/, filled in by hand. */
export type BrandFile = {
  name: string;
  /** The shop's address, such as "example.com". */
  shop: string;
  /** When and how the brand said yes. The import won't run without it. */
  permission: string;
  /** True once the brand has seen its pieces and agreed to go live. */
  approved: boolean;
  /** Feelings that suit most of the brand's pieces. */
  tags: Tag[];
  /** Largest bust, waist and hips each size fits, in inches. */
  chart: Partial<Record<Size, Body>>;
  /** Handles (the end of the product's address) to import. Empty means all. */
  only: string[];
  /** Facts the brand confirmed, or a better choice of tags, by handle. */
  pieces: Record<string, { fibres?: Record<string, number>; type?: PieceType; tags?: Tag[] }>;
};

export type ShopProduct = {
  title: string;
  handle: string;
  body_html: string | null;
  product_type: string;
  options: { name: string; values: string[] }[];
  variants: { option1: string | null; option2: string | null; option3: string | null; available: boolean; price: string }[];
  images: { src: string; width: number; height: number }[];
};

const SIZES_IN_ORDER: Size[] = ["XXS", "XS", "S", "M", "L", "XL", "XXL", "3XL", "4XL", "5XL"];
const SAME_SIZE: Record<string, Size> = { "2XS": "XXS", "2XL": "XXL", XXXL: "3XL", XXXXL: "4XL", XXXXXL: "5XL" };

/** Checks a brand file and lists everything that needs fixing, in plain words. */
export function problemsIn(file: BrandFile): string[] {
  const problems: string[] = [];
  if (!file.name?.trim()) problems.push("Add the brand's name.");
  if (!file.shop?.trim()) problems.push("Add the shop's address.");
  if (!file.permission?.trim()) problems.push("Write down when and how the brand gave permission to use its photos.");
  if (typeof file.approved !== "boolean") problems.push("Set approved to true or false.");
  if (!Array.isArray(file.only)) problems.push("Set only to a list of handles, or [] for all.");

  const chart = Object.entries(file.chart ?? {});
  if (chart.length === 0) problems.push("Add the brand's size chart.");
  for (const [size, body] of chart) {
    if (!SIZES_IN_ORDER.includes(size as Size)) problems.push(`The chart has a size we don't know: ${size}.`);
    if (!Array.isArray(body) || body.length !== 3 || !body.every((n) => n >= 24 && n <= 80))
      problems.push(`Size ${size} needs bust, waist and hips in inches.`);
  }
  if (!Array.isArray(file.tags)) problems.push("Set tags to a list, or [] for none.");
  if (!file.pieces) problems.push("Set pieces to {} if there is nothing to add.");
  const tagLists = [file.tags, ...Object.values(file.pieces ?? {}).map((p) => p.tags)];
  for (const tag of tagLists.flatMap((tags) => tags ?? [])) if (!TAGS.includes(tag)) problems.push(`Unknown tag: ${tag}.`);
  for (const [handle, { fibres, type }] of Object.entries(file.pieces ?? {})) {
    if (type && !TYPES.some(([known]) => known === type)) problems.push(`Unknown type for ${handle}: ${type}.`);
    if (fibres && Object.values(fibres).reduce((a, b) => a + b, 0) !== 100) problems.push(`The fibres for ${handle} don't add up to 100.`);
  }
  return problems;
}

/** Turns a description into plain text, keeping line breaks. */
export function plainText(html: string): string {
  const named: Record<string, string> = { amp: "&", nbsp: " ", quot: '"', lt: "<", gt: ">" };
  return html
    .replace(/<(style|script)[\s\S]*?<\/\1>/gi, "")
    .replace(/<\/?(p|div|br|li|ul|ol|h\d|tr|table)\b[^>]*>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&(amp|nbsp|quot|lt|gt);/g, (_, name: string) => named[name])
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCodePoint(Math.min(Number(code), 0x10ffff)))
    .replace(/[^\S\n]+/g, " ")
    .replace(/ ?\n[\n ]*/g, "\n")
    .trim();
}

// Every fibre we recognise. Two in one claim, as in "modal silk", means we can't be sure.
const FIBRES =
  "cotton|linen|silk|wool|hemp|jute|viscose|rayon|modal|lyocell|tencel|polyester|poly|elastane|spandex|lycra|nylon|polyamide|acrylic|lurex|acetate|cupro|bamboo|banana|cashmere|metallic";
const VAGUE = /\b(blend|mix|feel|like|vegan|art|artificial|faux|imitation)\b/i;

/** Reads a claim such as "98% cotton, 2% lurex". Null unless it's clear and adds up to 100. */
function readClaim(claim: string): Fibre[] | null {
  const fibreNames = () => new RegExp(`\\b(${FIBRES})\\b`, "gi");
  const parts = claim.trim().split(/(?<![\d.])(?=\d{1,3}(?:\.\d+)?\s*%)/);
  const leadIn = /^\d/.test(parts[0]) ? "" : parts.shift()!;
  // "Cotton 60%, linen 40%" puts the name first, so each number would get the wrong fibre.
  if (parts.length === 0 || fibreNames().test(leadIn) || VAGUE.test(claim)) return null;

  const fibres: Fibre[] = [];
  for (const part of parts) {
    const names = new Set([...part.matchAll(fibreNames())].map((m) => m[1].toLowerCase()));
    if (names.size !== 1) return null;
    fibres.push({ name: [...names][0], percent: parseFloat(part) });
  }
  if (new Set(fibres.map((f) => f.name)).size !== fibres.length) return null;
  return fibres.reduce((sum, f) => sum + f.percent, 0) === 100 ? fibres : null;
}

/**
 * The fibres on the shop's own fabric line. A percentage anywhere else could be
 * about something different ("wear it with our 100% linen trousers"), so it's ignored.
 */
export function readFibres(text: string): Fibre[] | null {
  const lines = (label: string) =>
    [...text.matchAll(new RegExp(`\\b(?:${label})\\s*[:\\-–]\\s*([^\\n]*)`, "gi"))]
      .map((m) => m[1].split(/\b(?:lining|care|wash|size|length|fit|note|model)\b|[;|]|\.(?!\d)/i)[0])
      .filter((claim) => claim.trim());
  const shell = lines("shell|outer|main fabric");
  const claims = shell.length ? shell : lines("fabric|material|composition|fabric composition|fabric details");
  if (claims.length === 0) return null;
  const answers = claims.map(readClaim);
  const first = JSON.stringify(answers[0]);
  return answers.every((a) => JSON.stringify(a) === first) ? answers[0] : null;
}

/** The lining, when the shop says it's made of something that isn't natural. */
export function unnaturalLining(text: string): string | null {
  const line = /\blin(?:ing|ed (?:in|with))\b\s*[:\-–]?\s*([^\n.;]{0,60})/gi;
  for (const [, lining] of text.matchAll(line)) {
    const found = /\b(polyester|poly\w*|crepe|satin|viscose|rayon|modal|nylon|georgette|acetate|synthetic|lycra)\b/i.exec(lining);
    if (found) return found[1].toLowerCase();
  }
  return null;
}

// Checked in order: a "shirt dress" is a dress, and a "maxi skirt" is a skirt.
const TYPES: [PieceType, RegExp][] = [
  ["bottom", /\b(skirt|pants?|trousers?|jeans|shorts|culottes|palazzos?)\b/i],
  ["dress", /\b(dress(es)?|maxi|midi|mini|gown|sundress)\b/i],
  ["top", /\b(tops?|shirts?|blouse|tees?|t-shirt|camisole|cami|corset|vest|waistcoat|tunic|bralette)\b/i],
  ["extra", /\b(bag|tote|scarf|stole|dupatta|bandana)\b/i],
];

/** The shop's own category decides first, then the title. */
export const readType = (product: Pick<ShopProduct, "product_type" | "title">): PieceType | null =>
  [product.product_type, product.title].flatMap((text) => TYPES.find(([, words]) => words.test(text))?.[0] ?? [])[0] ?? null;

const isSize = (name: string) => /\b(size|waist)\b/i.test(name);

function readSize(value: string): Size | null {
  const text = value.trim().toUpperCase();
  return SAME_SIZE[text] ?? SIZES_IN_ORDER.find((s) => s === text) ?? null;
}

function pickPhoto(product: ShopProduct, protocol: string): Photo | null {
  const found = product.images.find((image) => {
    if (!URL.canParse(image.src)) return false;
    const url = new URL(image.src);
    return url.protocol === protocol && /\.(jpe?g|png|webp)$/i.test(url.pathname) && image.width >= 600;
  });
  return found ? { src: found.src, width: found.width, height: found.height } : null;
}

export type Result =
  | { kind: "added"; piece: Piece; notes: string[] }
  /** The brand or we need to settle something first. */
  | { kind: "ask"; title: string; handle: string; reason: string }
  | { kind: "left out"; title: string; handle: string; reason: string };

export const shopAddress = (shop: string) => new URL(shop.includes("://") ? shop : `https://${shop}`);

/** Turns one shop product into a piece, or says why not. It never fills in a missing fact. */
export function toPiece(product: ShopProduct, brandId: string, file: BrandFile): Result {
  const { title, handle } = product;
  const ask = (reason: string): Result => ({ kind: "ask", title, handle, reason });
  const leaveOut = (reason: string): Result => ({ kind: "left out", title, handle, reason });
  const set = file.pieces[handle] ?? {};
  const text = plainText(product.body_html ?? "");
  const base = shopAddress(file.shop);

  if (/\bgift card\b/i.test(`${title} ${product.product_type}`)) return leaveOut("Gift card");
  const sizeOptions = product.options.filter((o) => isSize(o.name));
  if (/\b(co-?ords?|co-?ordinates?|sets?|combo)\b/i.test(`${title} ${product.product_type}`) || sizeOptions.length > 1)
    return leaveOut("Sold as a set, which the site can't show yet");
  if (!product.variants.some((v) => v.available)) return leaveOut("Sold out");

  const type = set.type ?? readType(product);
  if (!type) return ask("What is it: dress, top, bottom or extra?");

  const fabricChoices = product.options.find((o) => /\b(fabric|material)\b/i.test(o.name));
  if (fabricChoices && fabricChoices.values.length > 1) return leaveOut("Comes in more than one fabric, so one label can't be right");
  const fibres = set.fibres
    ? Object.entries(set.fibres).map(([name, percent]) => ({ name: name.toLowerCase(), percent }))
    : readFibres(text);
  if (!fibres) return ask("What is the fabric, with percentages?");
  const counted = naturalOrViscosePercent({ fibres })!;
  if (counted < MINIMUM_PERCENT) return leaveOut(`Only ${counted}% natural fibre, viscose, modal or lyocell`);
  const lining = unnaturalLining(text);
  if (lining) return leaveOut(`The lining is ${lining}`);

  const notes: string[] = [];
  const sizes: Size[] = [];
  if (type !== "extra") {
    const position = product.options.findIndex((o) => isSize(o.name));
    if (position < 0) return ask("Which sizes does it come in?");
    const key = `option${position + 1}` as "option1" | "option2" | "option3";
    const inStock = new Set(product.variants.filter((v) => v.available).map((v) => readSize(v[key] ?? "")));
    sizes.push(...SIZES_IN_ORDER.filter((s) => inStock.has(s) && file.chart[s]));
    const unmeasured = SIZES_IN_ORDER.filter((s) => inStock.has(s) && !file.chart[s]);
    if (unmeasured.length) notes.push(`${unmeasured.join(", ")} left off: not in the size chart`);
    if (sizes.length === 0) return ask("No size in stock matches the size chart. Which sizes fit which bodies?");
  }
  const colours = product.options.find((o) => /\bcolou?r\b/i.test(o.name));
  if (colours && colours.values.length > 1) notes.push("comes in several colours, so check the photo and sizes");

  const photo = pickPhoto(product, base.protocol);
  if (!photo) return ask("Is there a photo at least 600 pixels wide?");
  const prices = product.variants.filter((v) => v.available).map((v) => Number(v.price));
  const price = Math.min(...prices);
  if (!(price > 0)) return ask("What is the price?");
  if (Math.max(...prices) > price) notes.push("price changes by option, so the lowest is shown");

  const tags = set.tags ?? [...new Set([...file.tags, ...(Object.keys(readVibe(title)) as Tag[])])];
  if (tags.length === 0) return ask("Which feelings suit it? Add tags.");

  // Shops often add the fabric or colour after a bar: "Halter Top | Madras Checks".
  const name = title.replace(/\s*\|\s*/g, ", ").trim();
  const url = new URL(`/products/${encodeURIComponent(handle)}`, base).href;
  return { kind: "added", piece: { id: `${brandId}-${handle}`, name, brand: brandId, type, price: Math.round(price), fibres, sizes, tags, url, photo }, notes };
}

const PAGE = 250;
const TIMEOUT_MS = 20_000;

/** Reads a shop's public product list. Stops if prices aren't in rupees. */
export async function fetchProducts(shop: string): Promise<ShopProduct[]> {
  const get = async (path: string) => {
    const response = await fetch(new URL(path, shopAddress(shop)), { signal: AbortSignal.timeout(TIMEOUT_MS) });
    if (!response.ok) throw new Error(`${shop} answered ${response.status} for ${path}.`);
    return response.json().catch(() => {
      throw new Error(`${shop} didn't send a product list. It may not be a Shopify shop, or the list may be turned off.`);
    });
  };
  const { currency } = await get("/cart.js");
  if (currency !== "INR") throw new Error(`Prices at ${shop} are in ${currency ?? "an unknown currency"}, not rupees.`);

  const products: ShopProduct[] = [];
  for (let page = 1; ; page++) {
    const { products: batch } = await get(`/products.json?limit=${PAGE}&page=${page}`);
    if (!Array.isArray(batch)) throw new Error(`${shop} didn't send a product list.`);
    products.push(...batch);
    if (batch.length < PAGE) return products;
  }
}
