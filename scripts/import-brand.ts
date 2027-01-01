// Adds one brand's pieces to the site: npm run import -- brand-id
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { fetchProducts, problemsIn, toPiece, type BrandFile, type Result } from "../lib/shopify.ts";
import type { Piece } from "../lib/types.ts";

const OUTPUT = "data/imported.json";

const stop = (message: string): never => {
  console.error(message);
  process.exit(1);
};

const id = process.argv[2] ?? "";
if (!/^[a-z0-9-]{2,}$/.test(id)) stop("Say which brand, in small letters: npm run import -- brand-id");
const path = `brands/${id}.json`;
if (!existsSync(path)) stop(`There's no ${path} yet. Copy brands/example.json to that name and fill it in.`);

const file: BrandFile = JSON.parse(readFileSync(path, "utf8"));
const problems = problemsIn(file);
if (problems.length) stop(`Fix these in ${path} first:\n${problems.map((p) => `  - ${p}`).join("\n")}`);

const products = await fetchProducts(file.shop).catch((error: Error) => stop(`${error.message} Nothing was changed.`));
const handles = new Set(products.map((p) => p.handle));
const unknown = file.only.filter((handle) => !handles.has(handle));
const results = products
  .filter((p) => file.only.length === 0 || file.only.includes(p.handle))
  .map((p) => toPiece(p, id, file));

const added = results.filter((r) => r.kind === "added");
const list = (kind: "ask" | "left out", heading: string) => {
  const rows = results.filter((r): r is Extract<Result, { handle: string }> => r.kind === kind);
  if (rows.length) console.log(`\n${heading} (${rows.length})\n${rows.map((r) => `  ${r.title}: ${r.reason}\n    ${r.handle}`).join("\n")}`);
};

const saved: { brands: Record<string, unknown>; pieces: Piece[] } = JSON.parse(readFileSync(OUTPUT, "utf8"));
saved.brands[id] = { name: file.name, chart: file.chart, approved: file.approved };
saved.pieces = [...saved.pieces.filter((p) => p.brand !== id), ...added.map((r) => r.piece)];
if (added.length === 0) delete saved.brands[id];
writeFileSync(OUTPUT, `${JSON.stringify(saved, null, 2)}\n`);

console.log(`${file.name}: ${added.length} added of ${results.length} checked.`);
for (const { piece, notes } of added) console.log(`  ${piece.name}, ₹${piece.price}${notes.map((n) => `\n    Note: ${n}`).join("")}`);
list("ask", "Needs an answer. Put it under pieces in the brand file, then run this again");
list("left out", "Left out");
if (unknown.length) console.log(`\nNot found in the shop: ${unknown.join(", ")}`);
if (added.length && !file.approved) console.log(`\n${file.name} hasn't approved this yet. You can preview it with npm run dev, but npm run build will refuse.`);
