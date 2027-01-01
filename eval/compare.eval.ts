// Compares the word list with AI on vibes neither was written for.
// A vibe passes when at least one of its three strongest tags is in "good"
// and none is in "bad". Edit vibes.json if you disagree with an answer.
import { existsSync } from "node:fs";
import { expect, it } from "vitest";
import { TAGS, type Tag } from "../lib/types";
import { readVibe, type VibeProfile } from "../lib/vibe";
import { askAI, MODEL } from "../lib/vibe-ai";
import vibes from "./vibes.json";

// Groq's free plan allows 10 requests a minute, so AI answers come one at a time.
const GAP_MS = 7_000;

if (existsSync(".env.local")) process.loadEnvFile(".env.local");

const strongest = (profile: VibeProfile) =>
  (Object.entries(profile) as [Tag, number][]).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([tag]) => tag);
const passes = (tags: string[], row: (typeof vibes)[number]) =>
  tags.some((t) => row.good.includes(t)) && !tags.some((t) => row.bad.includes(t));

it("compares the word list with AI", async () => {
  for (const row of vibes) for (const tag of [...row.good, ...row.bad]) expect(TAGS, row.vibe).toContain(tag);

  const useAI = Boolean(process.env.GROQ_API_KEY);
  const rows: { vibe: string; list: string; ai: string }[] = [];
  const score = { list: 0, ai: 0 };
  const times: number[] = [];
  let failed = 0;

  const show = (who: "list" | "ai", tags: string[], row: (typeof vibes)[number]) => {
    const ok = passes(tags, row);
    if (ok) score[who]++;
    return `${ok ? "pass" : "FAIL"} ${tags.join(", ") || "nothing"}`;
  };

  if (useAI) console.log("Asking AI about 30 vibes. This takes about 4 minutes, to stay within the free limit.");
  for (const row of vibes) {
    const list = show("list", strongest(readVibe(row.vibe)), row);
    let ai = "not run";
    if (useAI) {
      const start = Date.now();
      try {
        const profile = await askAI(row.vibe);
        times.push(Date.now() - start);
        ai = show("ai", strongest(profile), row);
      } catch (error) {
        failed++;
        ai = `FAIL ${error instanceof Error ? error.message : "error"}`;
      }
      console.log(`${rows.length + 1} of ${vibes.length}: ${row.vibe}`);
      await new Promise((done) => setTimeout(done, GAP_MS));
    }
    rows.push({ vibe: row.vibe, list, ai });
  }

  console.table(rows);
  console.log(`Word list: ${score.list} of ${vibes.length}`);
  if (!useAI) return console.log("AI: not run. Add GROQ_API_KEY to .env.local first.");
  times.sort((a, b) => a - b);
  console.log(`AI (${MODEL}): ${score.ai} of ${vibes.length}`);
  console.log(`Typical wait ${times[times.length >> 1] ?? "?"} ms, slowest ${times.at(-1) ?? "?"} ms. Requests that failed: ${failed}.`);
});
