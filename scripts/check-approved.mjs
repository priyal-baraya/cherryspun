// Runs before every build, so a brand that hasn't approved its pieces can't go online.
import { readFileSync } from "node:fs";

const { brands } = JSON.parse(readFileSync("data/imported.json", "utf8"));
const waiting = Object.values(brands).filter((brand) => brand.approved !== true).map((brand) => brand.name);
if (waiting.length) {
  console.error(`Not building. Still waiting for approval from: ${waiting.join(", ")}.`);
  process.exit(1);
}
